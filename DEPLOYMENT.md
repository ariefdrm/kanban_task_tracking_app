# Deployment TaskFlow ke VPS

Runbook deployment ke VPS rumahweb (1 vCPU / 2GB RAM / 40GB disk).

Domain: **taskflow.ariefdarma.my.id** (registrar rumahweb), TLS via Let's Encrypt.

---

## Ringkasan arsitektur

```
                    Internet
                       │  :80
              ┌────────▼─────────┐
              │  nginx  (HOST)   │   ← bukan container, biar Certbot gampang
              └───┬──────────┬───┘
        /api/*    │          │   /*
   (prefix di-strip)         │
        ┌─────────▼──┐   ┌───▼──────────┐
        │ 127.0.0.1  │   │ 127.0.0.1    │   ← loopback saja, tidak publik
        │   :3001    │   │   :3000      │
        ├────────────┤   ├──────────────┤
        │ backend    │   │ frontend     │      docker compose
        │ NestJS     │   │ Nuxt (node)  │      (compose.prod.yml)
        │ :8000      │   │ :3000        │
        └─────┬──────┘   └──────────────┘
              │  taskflow_net
        ┌─────▼──────┐
        │ postgres 18│  volume: postgres_data
        └────────────┘
```

Image **tidak pernah di-build di VPS**. GitHub Actions build & push ke GHCR,
VPS cuma `pull` + `up -d`.

---

## Artefak di repo ini

| File | Fungsi |
| --- | --- |
| `.github/workflows/build-push.yml` | Build & push image backend + frontend ke GHCR tiap push ke `main` |
| `compose.prod.yml` | Stack VPS — pull image dari GHCR, tanpa build, tanpa container nginx |
| `backend/Dockerfile` target `migrate` | Image sekali-jalan berisi CLI Prisma; menjalankan `migrate deploy` lalu keluar |
| `.env.vps` | Template env produksi → di-copy jadi `.env` di VPS |
| `nginx/taskflow.conf` | Server block nginx **host** (`/etc/nginx/sites-available/`) |
| `nginx/taskflow-upgrade-map.conf` | `map $connection_upgrade` → `/etc/nginx/conf.d/` |
| `scripts/vps-bootstrap.sh` | Provisioning VPS sekali jalan (swap, docker, ufw, nginx, user) |
| `scripts/vps-deploy.sh` | Deploy / redeploy / rollback |

File lama tetap dipakai untuk kebutuhan lain dan **tidak diubah**:
`compose.yml` (build lokal + nginx container), `compose.dev.yml` (dev),
`nginx/nginx.conf` (config nginx versi container).

---

## Koreksi terhadap rencana awal

Beberapa asumsi di draft awal berbeda dengan kondisi repo:

1. **Dockerfile sudah ada dan pakai bun, bukan npm/Node 20.**
   `backend/Dockerfile` dan `frontend/Dockerfile` sudah multi-stage dengan
   stage `production`. Backend jalan di atas `oven/bun:1-alpine`, frontend
   runtime-nya `node:22-alpine` (cuma menjalankan `.output/server/index.mjs`).
   Tidak ada yang perlu ditulis ulang — workflow tinggal memakai
   `target: production`.

2. **Backend listen di `:8000`, bukan `:3000`.** Di dalam container tetap 8000,
   dipublish ke host `127.0.0.1:3001`.

3. **Migrasi Prisma otomatis, lewat service `migrate`.** Compose menjalankan
   container `migrate` sampai selesai (`service_completed_successfully`)
   sebelum backend start, jadi langkah manual `docker compose exec backend ...`
   **tidak diperlukan**. Dulu ini dijalankan dari `backend/entrypoint.sh`, tapi
   itu memaksa CLI Prisma ikut masuk image runtime (+277MB) dan mengulang
   migrasi setiap kali backend restart.

4. **Frontend tetap butuh Node server, tidak bisa jadi static files.**
   `nuxt.config.ts` memakai `ssr: false` tapi dengan `routeRules: { '/': { ssr: true } }`,
   jadi route `/` masih di-render di server. Container frontend tetap wajib jalan.

5. **Google OAuth butuh domain + HTTPS.** Google menolak IP mentah dan skema
   `http` sebagai *authorized redirect URI* (`localhost` satu-satunya
   pengecualian). Karena domain sudah ada, ini sudah bukan penghalang — lihat
   bagian *Domain + HTTPS*. Kalau `GOOGLE_CLIENT_ID`/`SECRET` dibiarkan
   kosong, `AuthModule` melewati Google strategy dan cuma menulis warning di
   log, jadi aplikasi tetap boot normal dengan login email/password saja.

6. **Cookie auth tidak memakai flag `secure`** (`auth.controller.ts` hanya set
   `httpOnly` + `sameSite: 'lax'`), jadi sesi tetap jalan di HTTP. Setelah
   pindah ke HTTPS, pertimbangkan menambahkan `secure: true`.

---

## Alokasi memori (2GB RAM)

| Service | Limit | Catatan |
| --- | --- | --- |
| postgres | 512M | default `shared_buffers` 128MB, cukup |
| backend | 512M | NestJS + Prisma |
| frontend | 384M | Nitro server, idle ~100MB |
| **total container** | **~1.4G** | sisa ~600M untuk OS + nginx |
| swap | 2G | jaring pengaman spike, `vm.swappiness=10` |

Limit diset lewat `deploy.resources.limits.memory` — Docker Compose v2
menghormati ini di luar swarm mode.

---

## Langkah deployment

### 1. Push kode → image ter-build

```bash
git add .
git commit -m "chore: add VPS deployment artifacts"
git push origin main
```

Cek tab **Actions** sampai job "Build & Push Images" hijau, lalu buka tab
**Packages** di profil GitHub — akan muncul dua package:

```
ghcr.io/ariefdrm/kanban_task_tracking_app-backend
ghcr.io/ariefdrm/kanban_task_tracking_app-frontend
```

Package baru default-nya **private**. Dua pilihan:

- **Jadikan public** (paling simpel): Package → Package settings → Change
  visibility → Public. VPS bisa pull tanpa login.
- **Tetap private**: buat PAT (classic) dengan scope `read:packages`, lalu di
  VPS `echo <PAT> | docker login ghcr.io -u ariefdrm --password-stdin`.

### 2. Provisioning VPS (sekali saja)

SSH sebagai root, lalu:

```bash
apt-get update && apt-get install -y git
git clone https://github.com/ariefdrm/kanban_task_tracking_app.git /root/taskflow
cd /root/taskflow
bash scripts/vps-bootstrap.sh deploy
```

Script ini idempotent (aman diulang) dan mengerjakan: swap 2GB + swappiness,
Docker CE + compose plugin, user `deploy` (docker + sudo, SSH key ikut
disalin dari root), ufw (SSH/80/443), nginx, unattended-upgrades, serta
rotasi log docker global.

Script **tidak** menyentuh `sshd_config`. Setelah memastikan bisa login
sebagai `deploy`, matikan login root/password sendiri:

```bash
sudo sed -i 's/^#\?PermitRootLogin.*/PermitRootLogin no/' /etc/ssh/sshd_config
sudo sed -i 's/^#\?PasswordAuthentication.*/PasswordAuthentication no/' /etc/ssh/sshd_config
sudo systemctl reload ssh
```

### 3. Siapkan aplikasi

Login ulang sebagai `deploy` (wajib, supaya keanggotaan grup `docker` aktif):

```bash
ssh deploy@<VPS_IP>
git clone https://github.com/ariefdrm/kanban_task_tracking_app.git ~/taskflow
cd ~/taskflow
cp .env.vps .env
```

Generate secret lalu edit `.env`:

```bash
openssl rand -hex 24   # → POSTGRES_PASSWORD (alfanumerik saja!)
openssl rand -hex 64   # → JWT_SECRET
nano .env
```

Yang wajib diisi: `POSTGRES_PASSWORD` dan `JWT_SECRET`. `CORS_ORIGIN`,
`FRONTEND_URL`, dan `GOOGLE_CALLBACK_URL` sudah menunjuk ke
`https://taskflow.ariefdarma.my.id`.

Kalau sertifikat TLS belum terbit (langkah *Domain + HTTPS* di bawah), turunkan
dulu `CORS_ORIGIN` dan `FRONTEND_URL` ke `http://taskflow.ariefdarma.my.id`, lalu naikkan
ke `https://` setelah certbot selesai — kalau tidak, redirect setelah login akan
mengarah ke origin yang belum melayani HTTPS.

> `POSTGRES_PASSWORD` di-interpolasi ke dalam `DATABASE_URL`, jadi hindari
> karakter `@ : / ? #` — pakai output `openssl rand -hex` apa adanya.

### 4. Pasang nginx host

```bash
sudo cp nginx/taskflow-upgrade-map.conf /etc/nginx/conf.d/
sudo cp nginx/taskflow.conf /etc/nginx/sites-available/taskflow
sudo ln -sf /etc/nginx/sites-available/taskflow /etc/nginx/sites-enabled/taskflow
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t && sudo systemctl reload nginx
```

### 5. Deploy

```bash
bash scripts/vps-deploy.sh
```

Script akan `pull` → `up -d` → tunggu health check backend → prune image lama
→ smoke test. Compose menjalankan service `migrate` sampai selesai lebih dulu,
baru backend start.

Buka `http://taskflow.ariefdarma.my.id` di browser (HTTPS menyusul di langkah 6).

---

## Operasional

```bash
cd ~/taskflow

# Deploy versi terbaru dari main
git pull && bash scripts/vps-deploy.sh

# Rollback / pin ke build tertentu (tag sha-xxxxxxx ada di GHCR)
bash scripts/vps-deploy.sh sha-a1b2c3d

# Log
docker compose -f compose.prod.yml logs -f backend
docker compose -f compose.prod.yml logs -f frontend
docker compose -f compose.prod.yml logs migrate     # hasil migrasi deploy terakhir

# Status + pemakaian resource
docker compose -f compose.prod.yml ps
docker stats --no-stream
free -h

# Restart satu service
docker compose -f compose.prod.yml restart backend

# Stop semua
docker compose -f compose.prod.yml down
```

### Backup database

```bash
# Backup
docker exec taskflow_postgres pg_dump -U taskflow taskflow_db \
  | gzip > ~/backup-$(date +%F).sql.gz

# Restore
gunzip -c ~/backup-2026-08-25.sql.gz \
  | docker exec -i taskflow_postgres psql -U taskflow -d taskflow_db
```

Cron harian, simpan 7 hari terakhir:

```bash
crontab -e
# 0 3 * * * docker exec taskflow_postgres pg_dump -U taskflow taskflow_db | gzip > ~/backups/db-$(date +\%F).sql.gz && find ~/backups -name 'db-*.sql.gz' -mtime +7 -delete
```

---

## 6. Domain + HTTPS

### a. Arahkan DNS di rumahweb

Login ke **Clientzone rumahweb → Domain → Manage Domain → DNS Management**.
Kalau menu itu belum aktif, klik **Ubah Nameserver** dulu supaya domain memakai
nameserver rumahweb (yang mengaktifkan DNS Management), lalu **Add New Record**.

Cukup satu A record — ganti `<VPS_IP>` dengan IP publik VPS:

| Type | Name / Host | Value | TTL |
| --- | --- | --- | --- |
| A | `taskflow` | `<VPS_IP>` | 3600 |

Kolom *Name* diisi `taskflow` saja (bukan FQDN penuh) — rumahweb menambahkan
`.ariefdarma.my.id` secara otomatis. Apex `ariefdarma.my.id` tidak perlu diubah dan
boleh tetap menunjuk ke mana pun; aplikasi hanya melayani subdomain ini.

Tunggu propagasi (biasanya 5–30 menit untuk `.my.id`), lalu verifikasi **dari
laptop**, bukan dari VPS:

```bash
dig +short taskflow.ariefdarma.my.id
# harus mengeluarkan IP VPS
```

Jangan lanjut ke certbot sebelum perintah itu benar — kalau A record belum
propagasi, ACME http-01 challenge gagal dan Let's Encrypt punya rate limit
(5 kegagalan per jam per akun/hostname).

### b. Pasang server block dengan nama domain

`nginx/taskflow.conf` di repo sudah memakai
`server_name taskflow.ariefdarma.my.id;`, jadi cukup:

```bash
cd ~/taskflow && git pull
sudo cp nginx/taskflow.conf /etc/nginx/sites-available/taskflow
sudo nginx -t && sudo systemctl reload nginx
```

Cek dulu bahwa HTTP polos sudah jalan lewat nama domain:

```bash
curl -I http://taskflow.ariefdarma.my.id
```

### c. Terbitkan sertifikat

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d taskflow.ariefdarma.my.id
```

Pilih opsi **redirect** saat ditanya, supaya HTTP otomatis dialihkan ke HTTPS.
Certbot mengedit `/etc/nginx/sites-available/taskflow` **di tempat**: menambah
server block `:443` dan blok redirect. File itu salinan, jadi `git pull`
berikutnya tidak menimpanya — tapi jangan `cp nginx/taskflow.conf` ke sana lagi
setelah ini, karena config TLS-nya akan hilang (kalau terlanjur, jalankan ulang
certbot).

Perpanjangan otomatis sudah dipasang certbot lewat systemd timer. Verifikasi:

```bash
systemctl list-timers | grep certbot
sudo certbot renew --dry-run
```

### d. Naikkan aplikasi ke HTTPS

Edit `~/taskflow/.env`:

```env
CORS_ORIGIN=https://taskflow.ariefdarma.my.id
FRONTEND_URL=https://taskflow.ariefdarma.my.id
```

```bash
docker compose -f compose.prod.yml up -d
```

Image frontend **tidak perlu di-build ulang** — `NUXT_PUBLIC_API_BASE=/api`
bersifat relatif same-origin, jadi otomatis ikut ke HTTPS.

### e. Aktifkan Google OAuth

Di Google Cloud Console → **Credentials → OAuth client** kamu, tambahkan ke
*Authorized redirect URIs*:

```
https://taskflow.ariefdarma.my.id/api/auth/google/callback
```

(URI `http://localhost:8000/auth/google/callback` untuk dev boleh tetap ada di
client yang sama.) Lalu di `~/taskflow/.env`:

```env
GOOGLE_CLIENT_ID=<client id>
GOOGLE_CLIENT_SECRET=<client secret>
GOOGLE_CALLBACK_URL=https://taskflow.ariefdarma.my.id/api/auth/google/callback
```

```bash
docker compose -f compose.prod.yml up -d backend
docker compose -f compose.prod.yml logs backend | grep -i google
```

Kalau warning "Google OAuth ... is disabled" sudah tidak muncul, strategy-nya
aktif. Google mencocokkan redirect URI **karakter per karakter** — beda
trailing slash atau `www` saja sudah menghasilkan `redirect_uri_mismatch`.

## Troubleshooting

| Gejala | Cek |
| --- | --- |
| `502 Bad Gateway` | `docker compose -f compose.prod.yml ps` — container up? `curl 127.0.0.1:3000` dan `curl 127.0.0.1:3001/health` |
| Backend `unhealthy` | `docker compose -f compose.prod.yml logs backend` — biasanya `DATABASE_URL` salah atau migrasi gagal |
| `denied` saat `docker pull` | Package GHCR masih private → `docker login ghcr.io` dengan PAT `read:packages` |
| Login berhasil tapi langsung logout | `CORS_ORIGIN` / `FRONTEND_URL` tidak sama persis dengan origin di browser (protokol + host, tanpa trailing slash) |
| Container di-OOM-kill | `dmesg \| grep -i oom`, `docker stats` — naikkan limit di `compose.prod.yml` atau kurangi limit postgres |
| `permission denied` docker | Belum logout/login ulang setelah masuk grup `docker` |

---

## Yang belum diotomasi

- **Auto-deploy dari CI.** Sekarang deploy masih manual (`vps-deploy.sh`).
  Bisa ditambahkan job SSH di workflow (butuh secret `VPS_HOST`, `VPS_USER`,
  `VPS_SSH_KEY`) yang menjalankan script yang sama.
- **Monitoring / alerting.** Belum ada; `docker stats` + `free -h` manual.
- **Backup off-site.** Backup masih di disk VPS yang sama.
