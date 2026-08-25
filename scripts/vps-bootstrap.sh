#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# One-time VPS provisioning for TaskFlow.
# Target: fresh Ubuntu 22.04/24.04, 1 vCPU / 2GB RAM / 40GB disk.
#
# Run ONCE as root on the VPS:
#   sudo bash scripts/vps-bootstrap.sh deploy
#
# ($1 = the non-root user to create; defaults to "deploy".)
#
# What it does — all steps are idempotent, re-running is safe:
#   1. apt update/upgrade
#   2. 2GB swap file (safety net for a 2GB-RAM box), swappiness 10
#   3. Docker CE + compose plugin from Docker's official repo
#   4. non-root user with docker + sudo access
#   5. nginx on the host
#   6. ufw: SSH + 80 + 443 only
#   7. unattended-upgrades for security patches
#
# It does NOT touch sshd_config — disabling root/password login is a manual
# decision you should make after confirming you can log in as the new user.
# ─────────────────────────────────────────────────────────────────────────────
set -euo pipefail

APP_USER="${1:-deploy}"
SWAP_FILE=/swapfile
SWAP_SIZE_MB=2048

log() { printf '\n\033[1;32m[bootstrap]\033[0m %s\n' "$*"; }
warn() { printf '\033[1;33m[bootstrap]\033[0m %s\n' "$*" >&2; }

if [ "$(id -u)" -ne 0 ]; then
  echo "Run this as root: sudo bash $0 ${APP_USER}" >&2
  exit 1
fi

export DEBIAN_FRONTEND=noninteractive

# ── 1. Base packages ─────────────────────────────────────────────────────────
log "Updating system packages"
apt-get update -qq
apt-get upgrade -y -qq
apt-get install -y -qq ca-certificates curl gnupg lsb-release ufw nginx unattended-upgrades

# ── 2. Swap ──────────────────────────────────────────────────────────────────
# Check the SIZE, not just the presence of the file: several VPS providers
# (rumahweb among them) ship a small /swapfile already enabled, and a
# presence-only test silently leaves you with 256MB on a 2GB box.
swap_bytes="$(swapon --show=NAME,SIZE --bytes --noheadings 2>/dev/null \
  | awk -v f="$SWAP_FILE" '$1 == f { print $2 }')"
swap_mb=$(( ${swap_bytes:-0} / 1024 / 1024 ))

if [ "$swap_mb" -ge "$SWAP_SIZE_MB" ]; then
  log "Swap at ${SWAP_FILE} is already ${swap_mb}MB — skipping"
else
  if [ "$swap_mb" -gt 0 ]; then
    log "Swap at ${SWAP_FILE} is only ${swap_mb}MB — growing to ${SWAP_SIZE_MB}MB"
    swapoff "$SWAP_FILE"
  else
    log "Creating ${SWAP_SIZE_MB}MB swap at ${SWAP_FILE}"
  fi
  # fallocate can produce a sparse file some kernels refuse to swap on; dd is slower but reliable.
  dd if=/dev/zero of="$SWAP_FILE" bs=1M count="$SWAP_SIZE_MB" status=none
  chmod 600 "$SWAP_FILE"
  mkswap "$SWAP_FILE" >/dev/null
  swapon "$SWAP_FILE"
  grep -q "^${SWAP_FILE}" /etc/fstab || echo "${SWAP_FILE} none swap sw 0 0" >> /etc/fstab
fi

# Prefer RAM, but let the kernel page out idle pages instead of OOM-killing.
log "Tuning vm.swappiness=10 / vfs_cache_pressure=50"
cat > /etc/sysctl.d/99-taskflow.conf <<'SYSCTL'
vm.swappiness=10
vm.vfs_cache_pressure=50
SYSCTL
sysctl -q --system

# ── 3. Docker ────────────────────────────────────────────────────────────────
if command -v docker >/dev/null 2>&1; then
  log "Docker already installed ($(docker --version))"
else
  log "Installing Docker CE + compose plugin"
  install -m 0755 -d /etc/apt/keyrings
  curl -fsSL https://download.docker.com/linux/ubuntu/gpg \
    | gpg --dearmor -o /etc/apt/keyrings/docker.gpg
  chmod a+r /etc/apt/keyrings/docker.gpg
  echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] \
https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo "$VERSION_CODENAME") stable" \
    > /etc/apt/sources.list.d/docker.list
  apt-get update -qq
  apt-get install -y -qq docker-ce docker-ce-cli containerd.io \
    docker-buildx-plugin docker-compose-plugin
  systemctl enable --now docker
fi

# Global log cap — a second line of defence next to the per-service limits in
# compose.prod.yml, so any container started by hand can't fill 40GB either.
if [ ! -f /etc/docker/daemon.json ]; then
  log "Setting global docker log rotation"
  mkdir -p /etc/docker
  cat > /etc/docker/daemon.json <<'DAEMON'
{
  "log-driver": "json-file",
  "log-opts": { "max-size": "10m", "max-file": "3" }
}
DAEMON
  systemctl restart docker
fi

# ── 4. App user ──────────────────────────────────────────────────────────────
if id -u "$APP_USER" >/dev/null 2>&1; then
  log "User ${APP_USER} already exists"
else
  log "Creating user ${APP_USER}"
  adduser --disabled-password --gecos "" "$APP_USER"
  warn "Set a password with: passwd ${APP_USER}   (or copy your SSH key over)"
fi
usermod -aG docker,sudo "$APP_USER"

# Carry root's authorized_keys over so you can SSH in as the new user right away.
if [ -f /root/.ssh/authorized_keys ] && [ ! -f "/home/${APP_USER}/.ssh/authorized_keys" ]; then
  log "Copying root's SSH authorized_keys to ${APP_USER}"
  install -d -m 700 -o "$APP_USER" -g "$APP_USER" "/home/${APP_USER}/.ssh"
  install -m 600 -o "$APP_USER" -g "$APP_USER" \
    /root/.ssh/authorized_keys "/home/${APP_USER}/.ssh/authorized_keys"
fi

# ── 5. Firewall ──────────────────────────────────────────────────────────────
log "Configuring ufw (SSH, HTTP, HTTPS)"
ufw allow OpenSSH >/dev/null
ufw allow 80/tcp  >/dev/null
ufw allow 443/tcp >/dev/null
ufw --force enable >/dev/null
ufw status verbose

# ── 6. nginx ─────────────────────────────────────────────────────────────────
log "Enabling nginx"
systemctl enable --now nginx

# ── 7. Automatic security updates ────────────────────────────────────────────
log "Enabling unattended-upgrades"
dpkg-reconfigure -f noninteractive unattended-upgrades >/dev/null 2>&1 || true

log "Done. Next steps:"
cat <<NEXT

  1. Log out and back in as '${APP_USER}' (needed for docker group membership):
       ssh ${APP_USER}@<VPS_IP>

  2. Clone the repo and prepare the environment:
       git clone https://github.com/ariefdrm/kanban_task_tracking_app.git ~/taskflow
       cd ~/taskflow
       cp .env.vps .env && nano .env      # fill in secrets + <VPS_IP>

  3. Install the host nginx config:
       sudo cp nginx/taskflow-upgrade-map.conf /etc/nginx/conf.d/
       sudo cp nginx/taskflow.conf /etc/nginx/sites-available/taskflow
       sudo ln -sf /etc/nginx/sites-available/taskflow /etc/nginx/sites-enabled/taskflow
       sudo rm -f /etc/nginx/sites-enabled/default
       sudo nginx -t && sudo systemctl reload nginx

  4. Log in to GHCR (only if the packages are private):
       echo <GITHUB_PAT> | docker login ghcr.io -u ariefdrm --password-stdin

  5. Deploy:
       bash scripts/vps-deploy.sh

NEXT
