 ▐▛███▜▌   Claude Code v2.1.191
▝▜█████▛▘  Sonnet 4.6 · Claude Pro
  ▘▘ ▝▝    ~/Projects/kanban_task_tracking_app


❯ /model                                                                        
  ⎿  Set model to Opus in plan mode, else Sonnet and saved as your default for
     new sessions

❯ apakah kamu bisa membantu saya dalam menysun draft untuk proyek penelitian    
  yang saya susun berdasarkan aplikasi yang saya                                
  kembangkan!. aplikasi ini saya kembangkang untuk menyelesaikan permasalahan   
  mahasiswa dalam melakukan tracking pada tugas perkualiahan, terutama untuk    
  mahasiswa yang memiliki jadwal padat di luar kelas, missalnya kuliah sambil   
  bekerja atau magang yang kesulitan untuk melakukan tracking tugas apa saja    
  yang telah di kerjakan atau belum dikerjakan. karena saya mengalami secara    
  pribadi bagaimana susahnya membagi waktu antara bekerja dengan berkuliah!.    
  yang menyebabkan saya menunda nunda tugas kuliah dikarenakan sulit nya        
  membagi waktu antara bekerja dengan berkuliah!.                               

● Tentu bisa! Berdasarkan aplikasi yang sudah kamu kembangkan dan latar belakang
  yang kamu ceritakan, saya bisa bantu menyusun draftnya.

  Sebelum mulai, ada beberapa hal yang perlu saya tanyakan agar draft-nya lebih
  tepat sasaran:

● User answered Claude's questions:
  ⎿  · Draft ini untuk keperluan apa? → laporan proyek penelitian, sebaagai 
     prasyarat untuk menlanjutkan ke tugas akhir.
     · Metode pengembangan / penelitian apa yang kamu gunakan atau rencanakan? →
     Agile / Scrum
     · Apakah penelitian ini mencakup pengujian ke pengguna (mahasiswa)? → Hanya
     pengujian teknis

● Baik, ini adalah laporan proyek penelitian sebagai prasyarat tugas akhir,
  menggunakan Agile/Scrum, dengan pengujian teknis. Saya akan susun draftnya
  sekarang.

  ---
  DRAFT LAPORAN PROYEK PENELITIAN

  ---
  JUDUL (Saran)

  "Pengembangan Aplikasi Kanban Task Tracking untuk Manajemen Tugas Perkuliahan 
  Mahasiswa Aktif Bekerja"

  (alternatif: "Rancang Bangun Sistem Manajemen Tugas Berbasis Kanban Board 
  untuk Mendukung Produktivitas Mahasiswa yang Menjalani Dual Role")

  ---
  BAB I — PENDAHULUAN

  1.1 Latar Belakang

  Mahasiswa yang menjalani peran ganda sebagai pelajar dan pekerja — baik
  bekerja paruh waktu maupun magang — menghadapi tantangan signifikan dalam
  mengelola waktu dan prioritas. Berdasarkan data [...], jumlah mahasiswa yang
  bekerja sambil kuliah di Indonesia mencapai [...] persen. Kondisi ini
  menyebabkan kesulitan dalam memantau status pengerjaan tugas perkuliahan,
  sehingga berdampak pada penumpukan tugas, keterlambatan pengumpulan, hingga
  penurunan prestasi akademik.

  Permasalahan ini dialami pula secara langsung oleh peneliti. Sebagai mahasiswa
  yang menjalani aktivitas di luar kampus, kesulitan dalam membagi waktu antara
  pekerjaan dan kewajiban akademik menyebabkan tendensi menunda pengerjaan
  tugas (procrastination). Salah satu faktor yang memperburuk kondisi ini adalah
  tidak adanya sistem yang membantu mahasiswa melacak secara visual tugas mana
  yang sudah, sedang, maupun belum dikerjakan.

  Metode Kanban, yang berasal dari sistem manajemen produksi Toyota, telah
  terbukti efektif dalam meningkatkan visibilitas alur kerja melalui papan
  visual dengan kolom status (To Do, In Progress, Done). Konsep ini kemudian
  diadopsi secara luas dalam manajemen proyek perangkat lunak melalui alat
  seperti Trello dan Jira. Namun, alat-alat tersebut bersifat umum dan tidak
  dirancang khusus untuk konteks akademik mahasiswa.

  Berdasarkan permasalahan di atas, penelitian ini mengembangkan aplikasi task 
  tracking berbasis Kanban yang dirancang khusus untuk membantu mahasiswa —
  terutama yang memiliki jadwal padat di luar kelas — dalam memantau dan
  mengelola tugas perkuliahan secara terstruktur.

  ---
  1.2 Rumusan Masalah

  Berdasarkan latar belakang yang telah diuraikan, rumusan masalah dalam
  penelitian ini adalah:

  1. Bagaimana merancang dan membangun sistem task tracking berbasis Kanban yang
  dapat membantu mahasiswa aktif bekerja dalam memantau status pengerjaan tugas
  perkuliahan?
  2. Bagaimana hasil pengujian fungsional sistem yang dikembangkan?

  ---
  1.3 Tujuan Penelitian

  1. Merancang dan membangun aplikasi task tracking berbasis Kanban sebagai alat
  bantu manajemen tugas perkuliahan.
  2. Mengevaluasi fungsionalitas sistem melalui pengujian teknis (black-box 
  testing).

  ---
  1.4 Manfaat Penelitian

  Bagi Mahasiswa:
  Memberikan alat bantu visual yang mudah digunakan untuk melacak status tugas
  perkuliahan, sehingga dapat mengurangi risiko keterlambatan dan penumpukan
  tugas.

  Bagi Peneliti:
  Menerapkan ilmu rekayasa perangkat lunak dalam pengembangan aplikasi nyata
  yang menjawab permasalahan yang dialami secara langsung.

  Bagi Institusi:
  Dapat dijadikan referensi pengembangan sistem pendukung produktivitas
  mahasiswa di lingkungan perguruan tinggi.

  ---
  1.5 Batasan Masalah

  1. Aplikasi dikembangkan sebagai aplikasi web dengan arsitektur monorepo
  (frontend dan backend terpisah).
  2. Fitur yang dikembangkan meliputi: autentikasi pengguna (termasuk Google
  OAuth), manajemen tugas dengan status (To Do, In Progress, Done), dan
  pengelompokan berdasarkan prioritas.
  3. Pengujian dilakukan secara teknis (functional/black-box testing), tanpa
  pengujian ke responden pengguna.
  4. Basis data menggunakan PostgreSQL dengan ORM Prisma.

  ---
  BAB II — TINJAUAN PUSTAKA

  2.1 Manajemen Waktu Mahasiswa

  (isi dengan teori manajemen waktu, referensi jurnal terkait prokrastinasi pada
  mahasiswa dual-role)

  2.2 Metode Kanban

  Kanban adalah metode manajemen alur kerja visual yang menggunakan papan
  (board) dengan kolom status untuk memantau progres pekerjaan [...]. Prinsip
  utama Kanban meliputi: visualisasi alur kerja, pembatasan pekerjaan dalam
  progres (WIP limit), dan peningkatan berkelanjutan.

  2.3 Teknologi yang Digunakan

  ┌─────────────┬─────────────────────────────────┐
  │  Komponen   │            Teknologi            │
  ├─────────────┼─────────────────────────────────┤
  │ Backend     │ NestJS 11 (Node.js/Bun runtime) │
  ├─────────────┼─────────────────────────────────┤
  │ Frontend    │ Nuxt 4 / Vue 3                  │
  ├─────────────┼─────────────────────────────────┤
  │ Database    │ PostgreSQL 18                   │
  ├─────────────┼─────────────────────────────────┤
  │ ORM         │ Prisma                          │
  ├─────────────┼─────────────────────────────────┤
  │ Autentikasi │ JWT + Google OAuth 2.0          │
  ├─────────────┼─────────────────────────────────┤
  │ Styling     │ Tailwind CSS                    │
  └─────────────┴─────────────────────────────────┘

  2.4 Penelitian Terkait

  (isi dengan minimal 3–5 penelitian sebelumnya yang relevan: aplikasi task 
  management, Kanban untuk mahasiswa, atau produktivitas mahasiswa)

  ---
  BAB III — METODOLOGI PENELITIAN

  3.1 Metode Pengembangan

  Penelitian ini menggunakan metode pengembangan perangkat lunak Agile dengan 
  kerangka kerja Scrum. Scrum membagi proses pengembangan ke dalam iterasi
  pendek yang disebut sprint, memungkinkan evaluasi dan penyesuaian
  berkelanjutan terhadap fitur yang dikembangkan.

  3.2 Tahapan Pengembangan

  Sprint 1 — Fondasi & Autentikasi
  - Setup repositori monorepo
  - Perancangan skema database (Prisma schema)
  - Implementasi modul autentikasi: registrasi, login, JWT refresh token, Google
  OAuth

  Sprint 2 — Fitur Inti Task Management
  - Implementasi CRUD tugas dengan status Kanban
  - Pengembangan tampilan Kanban board di frontend
  - Integrasi frontend–backend via REST API

  Sprint 3 — Fitur Tambahan & Penyempurnaan
  - Sidebar yang dapat dilipat (collapsible sidebar)
  - Halaman profil pengguna
  - Loading screen & transisi halaman
  - Notifikasi deadline

  Sprint 4 — Pengujian & Dokumentasi
  - Black-box testing seluruh fitur
  - Perbaikan bug
  - Penyusunan laporan

  3.3 Perancangan Sistem

  (sertakan: use case diagram, ERD/class diagram, arsitektur sistem)

  Arsitektur Sistem:
  Sistem dibangun dengan arsitektur client-server terpisah. Backend (NestJS)
  menyediakan REST API pada port 8000, sedangkan frontend (Nuxt 4) berjalan pada
  port 3000. Komunikasi antar keduanya menggunakan HTTP dengan autentikasi
  berbasis JWT yang disimpan di cookie dan localStorage.

  3.4 Metode Pengujian

  Pengujian dilakukan menggunakan metode Black-Box Testing dengan pendekatan
  functional testing. Setiap fitur diuji berdasarkan skenario uji yang mencakup:
  - Alur normal (happy path)
  - Alur abnormal (input tidak valid, akses tidak terotorisasi)

  ---
  BAB IV — HASIL DAN PEMBAHASAN

  4.1 Implementasi Sistem

  (screenshot antarmuka aplikasi: halaman login, dashboard Kanban board, halaman
  profil, dll)

  4.2 Hasil Pengujian

  (tabel hasil black-box testing)

  ┌─────┬─────────────┬─────────────┬──────────────┬────────────────┬───────┐
  │ No  │ Fungsi yang │  Skenario   │    Input     │   Expected     │ Hasil │
  │     │    Diuji    │             │              │     Output     │       │
  ├─────┼─────────────┼─────────────┼──────────────┼────────────────┼───────┤
  │     │             │             │ Email &      │ Akun dibuat,   │ ✓     │
  │ 1   │ Registrasi  │ Data valid  │ password     │ redirect ke    │ Pass  │
  │     │             │             │ valid        │ dashboard      │       │
  ├─────┼─────────────┼─────────────┼──────────────┼────────────────┼───────┤
  │     │             │ Email       │ Email yang   │ Pesan error    │ ✓     │
  │ 2   │ Registrasi  │ duplikat    │ sudah        │ "email sudah   │ Pass  │
  │     │             │             │ terdaftar    │ digunakan"     │       │
  ├─────┼─────────────┼─────────────┼──────────────┼────────────────┼───────┤
  │     │             │             │ Email &      │ Token          │       │
  │ 3   │ Login       │ Kredensial  │ password     │ diterima,      │ ✓     │
  │     │             │ valid       │ benar        │ masuk          │ Pass  │
  │     │             │             │              │ dashboard      │       │
  ├─────┼─────────────┼─────────────┼──────────────┼────────────────┼───────┤
  │ ... │ ...         │ ...         │ ...          │ ...            │ ...   │
  └─────┴─────────────┴─────────────┴──────────────┴────────────────┴───────┘

  4.3 Pembahasan

  (analisis hasil pengujian, kelebihan dan kekurangan sistem, perbandingan 
  dengan penelitian terkait)

  ---
  BAB V — PENUTUP

  5.1 Kesimpulan

  Aplikasi Kanban task tracking untuk manajemen tugas perkuliahan mahasiswa
  aktif bekerja telah berhasil dikembangkan menggunakan pendekatan Agile/Scrum.
  Sistem yang dibangun mencakup fitur autentikasi (email/password dan Google
  OAuth), manajemen tugas berbasis Kanban board, serta antarmuka yang responsif.
  Hasil pengujian black-box menunjukkan bahwa seluruh fitur utama berjalan
  sesuai dengan spesifikasi yang telah ditentukan.

  5.2 Saran

  1. Pengembangan selanjutnya dapat mencakup pengujian kegunaan (usability 
  testing) kepada responden mahasiswa untuk mengukur efektivitas aplikasi secara
  empiris.
  2. Penambahan fitur notifikasi real-time dan integrasi kalender akademik.
  3. Pengembangan versi mobile untuk meningkatkan aksesibilitas.

  ---
  DAFTAR PUSTAKA

  (gunakan format sesuai ketentuan institusi — APA, IEEE, atau lainnya)

  ---
  Ini adalah kerangka draft yang bisa langsung kamu kembangkan. Beberapa bagian
  masih perlu kamu isi sendiri, terutama:

  1. Data statistik di latar belakang (cari jurnal/BPS tentang mahasiswa yang
  bekerja)
  2. Penelitian terkait di BAB II (minimal 3–5 referensi jurnal)
  3. Diagram (use case, ERD, arsitektur)
  4. Tabel pengujian (isi berdasarkan pengujian aktual yang kamu lakukan)
  5. Screenshot implementasi

  Mau saya bantu bagian tertentu lebih detail, misalnya memperluas latar
  belakang, atau menyusun skenario pengujian black-box secara lengkap?

✻ Sautéed for 1m 20s

❯ sebelum saya berikan instruksi untuk menyusun laporan ataupun membuat file    
  laporan. jangan memberikan hasil yang tidak sesuai instruksi saya!            

● Siap, saya mengerti. Saya tidak akan membuat draft atau file apapun sebelum
  ada instruksi spesifik dari kamu. Silakan lanjutkan dengan instruksinya.

✻ Churned for 4s

❯ pertama tama saya ingin kamu membantu saya dalam meyusun draft bab 4          
  berdasarkan guideline @.docs/report-structures.md segala macam informasi      
  tentang goals yang ingin saya tuju ada di dalam folder @.docs/ . kamu akan    
  membuat draft bab 4 menggunakan segala informasi yang ada di dalam folder     
  docs tersebut!. dan hasil nya akan berupa documen word dan pdf yang akan kamu 
  simpan di dalam folder docs.                                                  
  ⎿  Read .docs/report-structures.md (172 lines)
  ⎿  Listed directory .docs/

● Saya akan baca semua file di .docs/ terlebih dahulu sebelum mulai menyusun.

  Read 3 files (ctrl+o to expand)

● Sekarang saya baca skema database untuk bagian 4.4.

  Searched for 1 pattern, read 1 file (ctrl+o to expand)

● Semua informasi sudah terkumpul. Sekarang saya cek tools yang tersedia untuk
  membuat file Word dan PDF.

  Ran 8 shell commands (ctrl+o to expand)

● Semua tools siap. Sekarang saya tulis script untuk generate dokumen BAB 4.

● Write(/tmp/claude-1000/-home-arief-Projects-kanban-task-tracking-app/ae5c07b0-
       1ce8-47bd-a7f1-f7e3ec3f531c/scratchpad/docgen/generate.mjs)
  ⎿  Wrote 1024 lines to ../../../../tmp/claude-1000/-home-arief-Projects-k
     anban-task-tracking-app/ae5c07b0-1ce8-47bd-a7f1-f7e3ec3f531c/scratchpa
     d/docgen/generate.mjs
       1 import {
       2   Document,
       3   Paragraph,
       4   TextRun,
       5   HeadingLevel,
       6   Table,
       7   TableRow,
       8   TableCell,
       9   WidthType,
      10   BorderStyle,
     … +1229 lines (ctrl+o to expand)

  Ran 1 shell command (ctrl+o to expand)

● DOCX berhasil dibuat. Sekarang buat versi PDF menggunakan pdfkit.

● Write(/tmp/claude-1000/-home-arief-Projects-kanban-task-tracking-app/ae5c07b0-
       1ce8-47bd-a7f1-f7e3ec3f531c/scratchpad/docgen/generate-pdf.mjs)
  ⎿  Wrote 618 lines to ../../../../tmp/claude-1000/-home-arief-Projects-ka
     nban-task-tracking-app/ae5c07b0-1ce8-47bd-a7f1-f7e3ec3f531c/scratchpad
     /docgen/generate-pdf.mjs
       1 import PDFDocument from "pdfkit";
       2 import { createWriteStream } from "fs";
       3 
       5   "/home/arief/Projects/kanban_task_tracking_app/.docs/BAB_IV_An
         alisis_dan_Perancangan_Sistem.pdf";
       6 
       7 const doc = new PDFDocument({
       8   size: "A4",
         t ~1.5in, others ~1in
      10   info: {
     … +810 lines (ctrl+o to expand)

  Listed 1 directory, ran 1 shell command (ctrl+o to expand)
● Kedua file berhasil dibuat. Berikut ringkasannya:

  File yang dihasilkan di .docs/:
  - BAB_IV_Analisis_dan_Perancangan_Sistem.docx (22KB)
  - BAB_IV_Analisis_dan_Perancangan_Sistem.pdf (38KB)

  Isi BAB 4 yang sudah ditulis:

  ┌─────────────┬────────────────────────────────────────────────────────────┐
  │   Subbab    │                           Konten                           │
  ├─────────────┼────────────────────────────────────────────────────────────┤
  │ 4.1         │ Analisis sistem: gambaran umum, permasalahan, tujuan       │
  ├─────────────┼────────────────────────────────────────────────────────────┤
  │ 4.2.1       │ Tabel kebutuhan fungsional F01–F07                         │
  ├─────────────┼────────────────────────────────────────────────────────────┤
  │ 4.2.2       │ Tabel kebutuhan non-fungsional (keamanan, usability,       │
  │             │ reliability, maintainability, kompatibilitas, performa)    │
  ├─────────────┼────────────────────────────────────────────────────────────┤
  │ 4.3.1       │ Tabel aktor & 12 use case                                  │
  ├─────────────┼────────────────────────────────────────────────────────────┤
  │ 4.3.2–4.3.6 │ Tabel alur aktivitas: registrasi, login, kelola Workspace, │
  │             │  kelola tugas, perubahan status                            │
  ├─────────────┼────────────────────────────────────────────────────────────┤
  │ 4.3.7       │ Tabel class diagram dari skema Prisma (User, Board,        │
  │             │ Column, Task, RefreshToken, Activity)                      │
  ├─────────────┼────────────────────────────────────────────────────────────┤
  │ 4.4.1       │ Tabel relasi ERD                                           │
  ├─────────────┼────────────────────────────────────────────────────────────┤
  │ 4.4.2       │ 6 tabel struktur basis data (users, refresh_tokens,        │
  │             │ boards, columns, tasks, activities)                        │
  ├─────────────┼────────────────────────────────────────────────────────────┤
  │ 4.5.1–4.5.5 │ Deskripsi rancangan antarmuka setiap halaman               │
  └─────────────┴────────────────────────────────────────────────────────────┘

  Setiap subbab yang memerlukan diagram (use case, activity, class, ERD,
  wireframe) sudah diberi placeholder bertuliskan "sisipkan diagram di sini"
  yang bisa kamu ganti dengan gambar aktual.

✻ Brewed for 7m 9s

❯ apakah kamu membuat laporan draft bab 4 tersebut berdasarkan source code yang 
  ada di folder ini?.                                                           

● Tidak sepenuhnya. Saya hanya membaca:

  1. .docs/ — semua file dokumentasi (project_overview, feature_specification,
  terminology, report-structures)
  2. backend/prisma/schema.prisma — skema database

  Saya tidak membaca source code aktual seperti:
  - Backend: controller, service, module, DTO, strategy (folder backend/src/)
  - Frontend: pages, components, stores (folder frontend/app/)

  Jadi draft yang saya buat didasarkan pada dokumentasi yang kamu tulis di
  .docs/, bukan pada implementasi yang sebenarnya. Ada risiko ketidaksesuaian
  antara draft dengan apa yang benar-benar sudah diimplementasikan.

  Apakah kamu ingin saya baca source code yang ada terlebih dahulu agar draft
  BAB 4 — khususnya bagian analisis kebutuhan, use case, activity diagram, dan 
  class diagram — benar-benar mencerminkan implementasi aktual?

✻ Churned for 11s

❯ iya, baca dulu source code nya lalu perbarui draft bab 4                      

● Saya baca seluruh source code terlebih dahulu.

  Searched for 2 patterns (ctrl+o to expand)

● Banyak module yang belum saya baca. Saya baca semua sekarang secara paralel.

  Read 19 files (ctrl+o to expand)

● Hampir selesai, saya baca satu file terakhir yang penting.

  Read 3 files (ctrl+o to expand)

● Saya sudah baca semua source code. Ini temuan penting yang berbeda dari draft
  sebelumnya:

  1. Nama aplikasi: "TaskFlow" — ditemukan di semua <title> halaman
  2. Kolom bersifat dinamis — pengguna bisa tambah/edit/hapus/reorder kolom,
  bukan hanya 3 kolom fixed
  3. Fitur yang belum masuk draft: Manajemen Kolom (F baru), Dashboard Analitik,
  Riwayat Aktivitas, Manajemen Profil
  4. Move vs Reorder tugas berbeda — drag antar kolom pakai POST 
  /tasks/:id/move, drag dalam kolom pakai POST /tasks/:id/reorder
  5. Priority Escalation — sistem otomatis naikkan prioritas tugas mendekati
  deadline

  Sekarang saya perbarui kedua dokumen.

● Write(/tmp/claude-1000/-home-arief-Projects-kanban-task-tracking-app/ae5c07b0-
       1ce8-47bd-a7f1-f7e3ec3f531c/scratchpad/docgen/generate.mjs)
  ⎿  Added 426 lines, removed 604 lines
        9    WidthType,
       10    BorderStyle,
       11    AlignmentType,
       12 -  PageOrientation,                                            
       12    convertInchesToTwip,
       13    Packer,
       14    ShadingType,
       15  } from "docx";
       16  import { writeFileSync } from "fs";
       17  
       19 -// ─── Helpers ───────────────────────────────────────────────
          -──────────────────                                            
       20 -                                                              
       18  const FONT = "Times New Roman";
       22 -const FONT_SIZE = 24; // half-points → 12pt                   
       23 -const FONT_SIZE_HEADING1 = 28; // 14pt                        
       24 -const FONT_SIZE_HEADING2 = 26; // 13pt                        
       25 -const LINE_SPACING = { line: 480, lineRule: "auto" }; // doubl
          -e spacing                                                     
       19 +const FONT_SIZE = 24;                                         
       20 +const FONT_SIZE_H1 = 28;                                      
       21 +const FONT_SIZE_H2 = 26;                                      
       22 +const FONT_SIZE_H3 = 24;                                      
       23 +const BORDER = {                                              
       24 +  top: { style: BorderStyle.SINGLE, size: 1 },                
       25 +  bottom: { style: BorderStyle.SINGLE, size: 1 },             
       26 +  left: { style: BorderStyle.SINGLE, size: 1 },               
       27 +  right: { style: BorderStyle.SINGLE, size: 1 },              
       28 +};                                                            
       29  
       30 +// ─── Helpers ───────────────────────────────────────────────
          +──────────────────                                            
       31 +                                                              
       32  function h1(text) {
       33    return new Paragraph({
       34      text,
       35      heading: HeadingLevel.HEADING_1,
       36      alignment: AlignmentType.CENTER,
       37      spacing: { before: 400, after: 200 },
       33 -    run: { font: FONT, size: FONT_SIZE_HEADING1, bold: true },
       38    });
       39  }
       36 -                                                              
       40  function h2(text) {
       41    return new Paragraph({
       42      text,
       43      heading: HeadingLevel.HEADING_2,
       44      spacing: { before: 300, after: 160 },
       42 -    run: { font: FONT, size: FONT_SIZE_HEADING2, bold: true },
       45    });
       46  }
       45 -                                                              
       47  function h3(text) {
       48    return new Paragraph({
       49      text,
       50      heading: HeadingLevel.HEADING_3,
       51      spacing: { before: 240, after: 120 },
       51 -    run: { font: FONT, size: FONT_SIZE, bold: true },         
       52    });
       53  }
       54 -                                                              
       54  function p(text, opts = {}) {
       55    return new Paragraph({
       57 -    children: [                                               
       58 -      new TextRun({                                           
       59 -        text,                                                 
       60 -        font: FONT,                                           
       61 -        size: FONT_SIZE,                                      
       62 -        ...opts,                                              
       63 -      }),                                                     
       64 -    ],                                                        
       56 +    children: [new TextRun({ text, font: FONT, size: FONT_SIZE
          +, ...opts })],                                                
       57      alignment: AlignmentType.JUSTIFIED,
       66 -    spacing: { line: 480, lineRule: "auto", before: 0, after: 
          -160 },                                                        
       58 +    spacing: { line: 480, lineRule: "auto", after: 160 },     
       59      indent: { firstLine: convertInchesToTwip(0.5) },
       60    });
       61  }
       70 -                                                              
       71 -function bullet(text) {                                       
       72 -  return new Paragraph({                                      
       73 -    children: [new TextRun({ text, font: FONT, size: FONT_SIZE
          - })],                                                         
       74 -    bullet: { level: 0 },                                     
       75 -    spacing: { after: 80 },                                   
       76 -    alignment: AlignmentType.JUSTIFIED,                       
       77 -  });                                                         
       78 -}                                                             
       79 -                                                              
       62  function gap() {
       63    return new Paragraph({ text: "", spacing: { after: 100 } });
       64  }
       83 -                                                              
       84 -function tableNote(text) {                                    
       65 +function caption(text) {                                      
       66    return new Paragraph({
       86 -    children: [                                               
       87 -      new TextRun({                                           
       88 -        text,                                                 
       89 -        font: FONT,                                           
       90 -        size: FONT_SIZE,                                      
       91 -        italics: true,                                        
       92 -        color: "555555",                                      
       93 -      }),                                                     
       94 -    ],                                                        
       67 +    children: [new TextRun({ text, font: FONT, size: FONT_SIZE
          +, bold: true })],                                             
       68      alignment: AlignmentType.CENTER,
       96 -    spacing: { before: 80, after: 200 },                      
       69 +    spacing: { before: 200, after: 100 },                     
       70    });
       71  }
       99 -                                                              
      100 -function sectionLabel(text) {                                 
       72 +function placeholder(text) {                                  
       73    return new Paragraph({
      102 -    children: [new TextRun({ text, font: FONT, size: FONT_SIZE
          -, bold: true })],                                             
       74 +    children: [                                               
       75 +      new TextRun({ text, font: FONT, size: FONT_SIZE, italics
          +: true, color: "888888" }),                                   
       76 +    ],                                                        
       77      alignment: AlignmentType.CENTER,
      104 -    spacing: { before: 200, after: 100 },                     
       78 +    spacing: { before: 80, after: 200 },                      
       79    });
       80  }
       81  
      108 -// ─── Table builder ─────────────────────────────────────────
          -──────────────────                                            
      109 -                                                              
      110 -const BORDER = {                                              
      111 -  top: { style: BorderStyle.SINGLE, size: 1 },                
      112 -  bottom: { style: BorderStyle.SINGLE, size: 1 },             
      113 -  left: { style: BorderStyle.SINGLE, size: 1 },               
      114 -  right: { style: BorderStyle.SINGLE, size: 1 },              
      115 -};                                                            
      116 -                                                              
      117 -function cell(text, { bold = false, shading = false, width } =
          - {}) {                                                        
       82 +function cell(text, { bold = false, shade = false, width } = {
          +}) {                                                          
       83    return new TableCell({
       84      children: [
       85        new Paragraph({
      121 -        children: [                                           
      122 -          new TextRun({                                       
      123 -            text,                                             
      124 -            font: FONT,                                       
      125 -            size: FONT_SIZE,                                  
      126 -            bold,                                             
      127 -          }),                                                 
      128 -        ],                                                    
       86 +        children: [new TextRun({ text, font: FONT, size: FONT_
          +SIZE - 2, bold })],                                           
       87          alignment: AlignmentType.LEFT,
       88          spacing: { before: 60, after: 60 },
       89        }),
       90      ],
       91      borders: BORDER,
      134 -    shading: shading                                          
       92 +    shading: shade                                            
       93        ? { type: ShadingType.CLEAR, color: "auto", fill: "DDDDD
           D" }
       94        : undefined,
       95      width: width ? { size: width, type: WidthType.PERCENTAGE }
            : undefined,
       96      margins: { top: 80, bottom: 80, left: 120, right: 120 },
       97    });
       98  }
      141 -                                                              
       99  function headerRow(cols) {
      100    return new TableRow({
      144 -    children: cols.map((c) => cell(c, { bold: true, shading: t
          -rue })),                                                      
      101 +    children: cols.map((c) => cell(c, { bold: true, shade: tru
          +e })),                                                        
      102      tableHeader: true,
      103    });
      104  }
      148 -                                                              
      105  function dataRow(cols) {
      106    return new TableRow({ children: cols.map((c) => cell(c)) });
      107  }
      108  
      153 -// ─── Document Content ──────────────────────────────────────
          -──────────────────                                            
      109 +// ─── Content ───────────────────────────────────────────────
          +──────────────────                                            
      110  
      111  const children = [
      156 -  // ═════════════════════════════════════════════════════════
          -═════════════════                                             
      157 -  // BAB IV                                                   
      158 -  // ═════════════════════════════════════════════════════════
          -═════════════════                                             
      112 +                                                              
      113 +  // ═══════════ BAB IV ═══════════                           
      114    h1("BAB IV"),
      115    h1("ANALISIS DAN PERANCANGAN SISTEM"),
      116    gap(),
      117  
      163 -  // ── 4.1 ──────────────────────────────────────────────────
          -────────────────                                              
      118 +  // ─── 4.1 ─────────────────────────────────────────────────
          +────────────────                                              
      119    h2("4.1 Analisis Sistem"),
      120    gap(),
      166 -                                                              
      121    p(
      122      "Sistem yang dikembangkan dalam penelitian ini adalah apli
           kasi tracking tugas perkuliahan berbasis web " +
      169 -      "yang memanfaatkan visualisasi Kanban Board. Aplikasi in
          -i dirancang untuk membantu mahasiswa dalam " +                
      170 -      "memantau dan mengelola tugas perkuliahan secara mandiri
          - melalui representasi visual yang jelas dan " +               
      171 -      "terstruktur. Pengguna dapat mengelompokkan tugas berdas
          -arkan mata kuliah atau kebutuhan tertentu " +                 
      172 -      "melalui fitur Workspace, kemudian memantau status setia
          -p tugas melalui kolom To Do, Doing, dan Done " +              
      173 -      "pada Kanban Board."                                    
      123 +    "dengan nama TaskFlow. Aplikasi ini dirancang untuk memban
          +tu mahasiswa dalam memantau dan mengelola " +                 
      124 +    "tugas perkuliahan secara mandiri melalui representasi vis
          +ual Kanban Board. Pengguna dapat " +                          
      125 +    "mengelompokkan tugas berdasarkan mata kuliah atau kebutuh
          +an tertentu melalui fitur Board (Workspace), " +              
      126 +    "lalu memantau status setiap tugas melalui kolom-kolom sta
          +tus pada Kanban Board. Aplikasi dibangun " +                  
      127 +    "dengan arsitektur client-server, di mana backend NestJS m
          +enyediakan REST API dan frontend Nuxt 4 " +                   
      128 +    "mengonsumsinya melalui komunikasi HTTP terautentikasi."  
      129    ),
      130    p(
      131      "Permasalahan utama yang melatarbelakangi pengembangan sis
           tem ini adalah kesulitan yang dihadapi oleh " +
      177 -      "mahasiswa aktif bekerja atau magang dalam memantau stat
          -us pengerjaan tugas perkuliahan. Kondisi tersebut " +         
      178 -      "disebabkan oleh padatnya jadwal di luar kelas sehingga 
          -menimbulkan kecenderungan menunda pekerjaan " +               
      179 -      "(prokrastinasi) akibat tidak adanya alat bantu yang sec
          -ara visual menampilkan daftar tugas yang telah, " +           
      180 -      "sedang, maupun belum dikerjakan. Ketiadaan sistem track
          -ing yang sesuai dengan konteks akademik mahasiswa " +         
      181 -      "memperparah kondisi tersebut, karena alat manajemen tug
          -as yang ada pada umumnya bersifat umum dan tidak " +          
      182 -      "dirancang khusus untuk kebutuhan perkuliahan."         
      132 +    "mahasiswa aktif bekerja atau magang dalam memantau status
          + pengerjaan tugas perkuliahan. Kondisi tersebut " +           
      133 +    "disebabkan oleh padatnya jadwal di luar kelas sehingga me
          +nimbulkan kecenderungan menunda pekerjaan " +                 
      134 +    "(prokrastinasi) akibat tidak adanya alat bantu yang secar
          +a visual menampilkan daftar tugas yang telah, " +             
      135 +    "sedang, maupun belum dikerjakan. Ketiadaan sistem trackin
          +g yang sesuai dengan konteks akademik mahasiswa " +           
      136 +    "memperparah kondisi tersebut, karena alat manajemen tugas
          + yang tersedia pada umumnya bersifat umum dan " +             
      137 +    "tidak dirancang khusus untuk kebutuhan perkuliahan."     
      138    ),
      139    p(
      140      "Tujuan utama sistem ini adalah menyediakan antarmuka Kanb
           an Board yang mudah digunakan, memungkinkan " +
      186 -      "mahasiswa untuk mencatat tugas perkuliahan, mengategori
          -kannya ke dalam Workspace sesuai mata kuliah, " +             
      187 -      "serta memindahkan status tugas secara intuitif melalui 
          -mekanisme drag and drop. Dengan demikian, " +                 
      188 -      "mahasiswa dapat setiap saat melihat gambaran menyeluruh
          - mengenai beban tugas yang perlu diselesaikan " +             
      189 -      "tanpa bergantung pada ingatan atau catatan manual yang 
          -rentan terlewat."                                             
      141 +    "mahasiswa untuk mencatat tugas perkuliahan ke dalam Board
          + yang dikelompokkan sesuai mata kuliah, " +                   
      142 +    "memantau progres melalui perpindahan status tugas antar k
          +olom, serta memperoleh gambaran analitik " +                  
      143 +    "mengenai pola penyelesaian tugas. Dengan demikian, mahasi
          +swa dapat setiap saat melihat gambaran " +                    
      144 +    "menyeluruh mengenai beban tugas yang perlu diselesaikan t
          +anpa bergantung pada ingatan atau catatan " +                 
      145 +    "manual yang rentan terlewat."                            
      146    ),
      147    gap(),
      148  
      193 -  // ── 4.2 ──────────────────────────────────────────────────
          -────────────────                                              
      149 +  // ─── 4.2 ─────────────────────────────────────────────────
          +────────────────                                              
      150    h2("4.2 Analisis Kebutuhan Sistem"),
      151    gap(),
      152  
      153    h3("4.2.1 Kebutuhan Fungsional"),
      154    p(
      155      "Kebutuhan fungsional mendefinisikan seluruh layanan, peri
           laku, dan kemampuan yang wajib disediakan " +
      200 -      "oleh sistem kepada pengguna. Berdasarkan analisis perma
          -salahan dan tujuan sistem, kebutuhan fungsional " +           
      201 -      "yang ditetapkan adalah sebagai berikut."               
      156 +    "oleh sistem kepada pengguna. Berdasarkan analisis source 
          +code yang dikembangkan, kebutuhan fungsional " +              
      157 +    "sistem TaskFlow adalah sebagai berikut."                 
      158    ),
      159    gap(),
      160  
      205 -  sectionLabel("Tabel 4.1 Kebutuhan Fungsional Sistem"),      
      161 +  caption("Tabel 4.1 Kebutuhan Fungsional Sistem"),           
      162    new Table({
      163      width: { size: 100, type: WidthType.PERCENTAGE },
      164      rows: [
      165        headerRow(["Kode", "Fitur", "Deskripsi"]),
      210 -      dataRow([                                               
      211 -        "F01",                                                
      212 -        "Registrasi Akun",                                    
      213 -        "Pengguna dapat membuat akun baru untuk menggunakan ap
          -likasi dengan mengisi data email dan kata sandi.",            
      214 -      ]),                                                     
      215 -      dataRow([                                               
      216 -        "F02",                                                
      217 -        "Login",                                              
      218 -        "Pengguna dapat masuk ke dalam sistem menggunakan emai
          -l dan kata sandi yang telah terdaftar.",                      
      219 -      ]),                                                     
      220 -      dataRow([                                               
      221 -        "F03",                                                
      222 -        "Manajemen Workspace",                                
      223 -        "Pengguna dapat membuat, mengubah, dan menghapus Works
          -pace sebagai wadah pengelompokan tugas berdasarkan mata kuliah
          - atau kebutuhan tertentu.",                                   
      224 -      ]),                                                     
      225 -      dataRow([                                               
      226 -        "F04",                                                
      227 -        "Manajemen Tugas",                                    
      228 -        "Pengguna dapat membuat, membaca, memperbarui, dan men
          -ghapus tugas (CRUD) pada Workspace yang dipilih.",            
      229 -      ]),                                                     
      230 -      dataRow([                                               
      231 -        "F05",                                                
      232 -        "Kanban Board",                                       
      233 -        "Sistem menampilkan tugas dalam bentuk Kanban Board de
          -ngan tiga kolom status: To Do, Doing, dan Done.",             
      234 -      ]),                                                     
      235 -      dataRow([                                               
      236 -        "F06",                                                
      237 -        "Perpindahan Status Tugas",                           
      238 -        "Pengguna dapat memindahkan tugas dari satu kolom stat
          -us ke kolom status lainnya melalui mekanisme drag and drop.", 
      239 -      ]),                                                     
      240 -      dataRow([                                               
      241 -        "F07",                                                
      242 -        "Monitoring Status Tugas",                            
      243 -        "Pengguna dapat melihat status setiap tugas berdasarka
          -n posisi kartu tugas pada kolom Kanban Board.",               
      244 -      ]),                                                     
      166 +      dataRow(["F01", "Registrasi Akun",                      
      167 +        "Pengguna dapat membuat akun baru menggunakan email da
          +n kata sandi. Sistem mengenkripsi kata sandi menggunakan bcryp
          +t sebelum disimpan ke basis data."]),                         
      168 +      dataRow(["F02", "Login",                                
      169 +        "Pengguna dapat masuk ke sistem menggunakan email dan 
          +kata sandi, atau melalui akun Google (OAuth 2.0). Sistem mener
          +bitkan access token (JWT, berlaku 15 menit) dan refresh token 
          +(berlaku 7 hari) yang disimpan sebagai cookie HTTP-only."]),  
      170 +      dataRow(["F03", "Logout",                               
      171 +        "Pengguna dapat mengakhiri sesi aktif. Sistem mencabut
          + refresh token dari basis data dan menghapus cookie autentikas
          +i."]),                                                        
      172 +      dataRow(["F04", "Manajemen Board",                      
      173 +        "Pengguna dapat membuat, mengubah nama, menghapus, dan
          + mencari Board. Saat Board dibuat, sistem otomatis membuat tig
          +a kolom default: Todo (TODO), Doing (IN_PROGRESS), dan Done (D
          +ONE)."]),                                                     
      174 +      dataRow(["F05", "Manajemen Kolom",                      
      175 +        "Pengguna dapat menambahkan kolom baru pada Board, men
          +gubah nama dan tipe kolom, menghapus kolom, serta mengubah uru
          +tan kolom melalui drag and drop."]),                          
      176 +      dataRow(["F06", "Manajemen Tugas",                      
      177 +        "Pengguna dapat membuat tugas (title, description, pri
          +ority, dueDate), melihat detail tugas, memperbarui tugas, dan 
          +menghapus tugas. Sistem otomatis menerapkan eskalasi prioritas
          + pada tugas yang mendekati tenggat waktu."]),                 
      178 +      dataRow(["F07", "Kanban Board",                         
      179 +        "Sistem menampilkan seluruh tugas dalam suatu Board se
          +cara visual melalui kolom-kolom status yang dapat dikustomisas
          +i. Pengguna dapat menambah kolom baru selain kolom default."])
          +,                                                             
      180 +      dataRow(["F08", "Perpindahan Status Tugas",             
      181 +        "Pengguna dapat memindahkan tugas ke kolom status lain
          + melalui drag and drop (move). Perpindahan antar kolom dicatat
          + sebagai aktivitas TASK_MOVED. Pengguna juga dapat mengubah ur
          +utan tugas dalam kolom yang sama (reorder, dicatat sebagai TAS
          +K_REORDERED)."]),                                             
      182 +      dataRow(["F09", "Monitoring Status Tugas",              
      183 +        "Pengguna dapat melihat status setiap tugas berdasarka
          +n posisi kartu pada kolom Kanban Board."]),                   
      184 +      dataRow(["F10", "Dashboard Analitik",                   
      185 +        "Sistem menyediakan halaman dashboard yang menampilkan
          + statistik ringkasan (total Board, total tugas, jumlah tugas s
          +elesai, tingkat penyelesaian), grafik tren penyelesaian tugas 
          +harian, dan distribusi tugas berdasarkan prioritas. Data dapat
          + difilter per Board dan rentang waktu (7, 14, atau 30 hari)."]
          +),                                                            
      186 +      dataRow(["F11", "Riwayat Aktivitas",                    
      187 +        "Sistem mencatat seluruh aktivitas pengguna (pembuatan
          +, pembaruan, perpindahan, pengurutan ulang, dan penghapusan tu
          +gas) dalam bentuk log. Pengguna dapat melihat timeline aktivit
          +as, heatmap 8 minggu, streak hari aktif, dan distribusi aksi p
          +er Board."]),                                                 
      188 +      dataRow(["F12", "Manajemen Profil",                     
      189 +        "Pengguna dapat memperbarui nama tampilan dan mengubah
          + kata sandi. Akun yang dibuat melalui Google OAuth tidak dapat
          + mengubah kata sandi."]),                                     
      190      ],
      191    }),
      192    gap(),
     ...
      194    h3("4.2.2 Kebutuhan Non-Fungsional"),
      195    p(
      196      "Kebutuhan non-fungsional mendefinisikan batasan dan krite
           ria kualitas yang harus dipenuhi oleh sistem " +
      252 -      "di luar fungsi spesifiknya. Kebutuhan non-fungsional si
          -stem yang dikembangkan meliputi aspek-aspek berikut."         
      197 +    "di luar fungsi spesifiknya. Kebutuhan non-fungsional sist
          +em TaskFlow meliputi aspek-aspek berikut."                    
      198    ),
      199    gap(),
      200  
      256 -  sectionLabel("Tabel 4.2 Kebutuhan Non-Fungsional Sistem"),  
      201 +  caption("Tabel 4.2 Kebutuhan Non-Fungsional Sistem"),       
      202    new Table({
      203      width: { size: 100, type: WidthType.PERCENTAGE },
      204      rows: [
      205        headerRow(["No", "Aspek", "Deskripsi"]),
      261 -      dataRow([                                               
      262 -        "1",                                                  
      263 -        "Keamanan",                                           
      264 -        "Sistem menggunakan mekanisme autentikasi berbasis JSO
          -N Web Token (JWT) dengan refresh token rotation untuk menjaga 
          -keamanan sesi pengguna. Token disimpan dalam cookie HTTP-only 
          -untuk mencegah akses dari sisi klien.",                       
      265 -      ]),                                                     
      266 -      dataRow([                                               
      267 -        "2",                                                  
      268 -        "Kegunaan (Usability)",                               
      269 -        "Antarmuka dirancang dengan pendekatan visual Kanban B
          -oard yang intuitif sehingga pengguna dapat memahami dan mengop
          -erasikan sistem tanpa pelatihan khusus.",                     
      270 -      ]),                                                     
      271 -      dataRow([                                               
      272 -        "3",                                                  
      273 -        "Keandalan (Reliability)",                            
      274 -        "Sistem harus dapat berjalan secara konsisten dan meng
          -hasilkan respons yang tepat terhadap seluruh operasi pengguna 
          -tanpa kegagalan tak terduga pada kondisi normal.",            
      275 -      ]),                                                     
      276 -      dataRow([                                               
      277 -        "4",                                                  
      278 -        "Pemeliharaan (Maintainability)",                     
      279 -        "Kode sistem dikembangkan menggunakan arsitektur berla
          -pis (layered architecture) pada backend (NestJS) dan pemisahan
          - concerns pada frontend (Nuxt.js) untuk memudahkan pemeliharaa
          -n dan pengembangan lebih lanjut.",                            
      280 -      ]),                                                     
      281 -      dataRow([                                               
      282 -        "5",                                                  
      283 -        "Kompatibilitas",                                     
      284 -        "Aplikasi berbasis web dan dapat diakses melalui peram
          -ban modern (Chrome, Firefox, Edge) tanpa memerlukan pemasangan
          - perangkat lunak tambahan.",                                  
      285 -      ]),                                                     
      286 -      dataRow([                                               
      287 -        "6",                                                  
      288 -        "Kinerja (Performance)",                              
      289 -        "Sistem mampu memberikan respons API dalam waktu yang 
          -wajar untuk operasi CRUD standar pada kondisi penggunaan norma
          -l oleh satu pengguna.",                                       
      290 -      ]),                                                     
      206 +      dataRow(["1", "Keamanan",                               
      207 +        "Seluruh endpoint API (kecuali auth) dilindungi dengan
          + JwtAuthGuard yang memvalidasi JWT Bearer token. Token disimpa
          +n dalam cookie HTTP-only (httpOnly, sameSite: lax) untuk mence
          +gah akses JavaScript. Refresh token rotation diterapkan sehing
          +ga setiap penggunaan token refresh menghasilkan pasangan token
          + baru dan token lama dinonaktifkan."]),                       
      208 +      dataRow(["2", "Kegunaan (Usability)",                   
      209 +        "Antarmuka menggunakan desain responsif berbasis Tailw
          +ind CSS yang mendukung mode terang dan gelap. Mekanisme drag a
          +nd drop (vue-draggable-plus) menyediakan interaksi intuitif un
          +tuk memindahkan tugas dan kolom tanpa memerlukan pelatihan khu
          +sus."]),                                                      
      210 +      dataRow(["3", "Keandalan (Reliability)",                
      211 +        "Operasi yang melibatkan lebih dari satu perubahan bas
          +is data (seperti pembuatan tugas, perpindahan tugas, dan pengu
          +rutan) menggunakan transaksi Prisma ($transaction) untuk menja
          +ga konsistensi data."]),                                      
      212 +      dataRow(["4", "Pemeliharaan (Maintainability)",         
      213 +        "Backend dikembangkan dengan arsitektur berlapis (modu
          +le → controller → service) mengikuti pola NestJS. Setiap modul
          + (auth, boards, columns, task, analytics, activities, users) b
          +erdiri sendiri dengan tanggung jawab yang jelas."]),          
      214 +      dataRow(["5", "Kompatibilitas",                         
      215 +        "Aplikasi berbasis web dan dapat diakses melalui peram
          +ban modern (Chrome, Firefox, Edge) tanpa instalasi tambahan."]
          +),                                                            
      216 +      dataRow(["6", "Kinerja (Performance)",                  
      217 +        "Sistem menerapkan optimistic UI update pada operasi d
          +rag and drop sehingga tampilan diperbarui langsung tanpa menun
          +ggu respons server. Apabila permintaan ke server gagal, sistem
          + melakukan refetch otomatis untuk menyinkronkan kembali."]),  
      218      ],
      219    }),
      220    gap(),
      221  
      295 -  // ── 4.3 ──────────────────────────────────────────────────
          -────────────────                                              
      222 +  // ─── 4.3 ─────────────────────────────────────────────────
          +────────────────                                              
      223    h2("4.3 Perancangan Sistem"),
      224    gap(),
      225  
      226    h3("4.3.1 Use Case Diagram"),
      227    p(
      301 -    "Use case diagram menggambarkan interaksi antara aktor dan
          - sistem secara fungsional. Pada sistem ini " +                
      302 -      "terdapat satu aktor, yaitu Pengguna (mahasiswa yang tel
          -ah memiliki akun terdaftar). Berikut adalah " +               
      303 -      "deskripsi aktor dan use case yang terdapat dalam sistem
          -."                                                            
      228 +    "Use case diagram menggambarkan interaksi antara aktor dan
          + sistem secara fungsional. " +                                
      229 +    "Pada sistem TaskFlow terdapat satu aktor utama, yaitu Pen
          +gguna (mahasiswa yang telah " +                               
      230 +    "terdaftar dan terautentikasi). Berikut adalah deskripsi a
          +ktor dan seluruh use case yang " +                            
      231 +    "terdapat dalam sistem berdasarkan source code yang diimpl
          +ementasikan."                                                 
      232    ),
      233    gap(),
      234  
      307 -  sectionLabel("Tabel 4.3 Deskripsi Aktor"),                  
      235 +  caption("Tabel 4.3 Deskripsi Aktor"),                       
      236    new Table({
      237      width: { size: 100, type: WidthType.PERCENTAGE },
      238      rows: [
      239        headerRow(["Aktor", "Deskripsi"]),
      312 -      dataRow([                                               
      313 -        "Pengguna",                                           
      314 -        "Mahasiswa yang menggunakan aplikasi untuk mengelola d
          -an memantau tugas perkuliahan. Aktor ini melakukan seluruh int
          -eraksi terhadap sistem, mulai dari registrasi hingga pengelola
          -an tugas pada Kanban Board.",                                 
      315 -      ]),                                                     
      240 +      dataRow(["Pengguna",                                    
      241 +        "Mahasiswa yang menggunakan aplikasi TaskFlow untuk me
          +ngelola dan memantau tugas perkuliahan. Aktor ini melakukan se
          +luruh interaksi terhadap sistem, mulai dari registrasi hingga 
          +pemantauan analitik aktivitas."]),                            
      242      ],
      243    }),
      244    gap(),
      245  
      320 -  sectionLabel("Tabel 4.4 Deskripsi Use Case"),               
      246 +  caption("Tabel 4.4 Deskripsi Use Case"),                    
      247    new Table({
      248      width: { size: 100, type: WidthType.PERCENTAGE },
      249      rows: [
      250        headerRow(["Kode UC", "Nama Use Case", "Deskripsi", "Pra
           syarat"]),
      325 -      dataRow([                                               
      326 -        "UC-01",                                              
      327 -        "Registrasi",                                         
      328 -        "Pengguna membuat akun baru dengan mengisi email dan k
          -ata sandi.",                                                  
      329 -        "Belum memiliki akun",                                
      330 -      ]),                                                     
      331 -      dataRow([                                               
      332 -        "UC-02",                                              
      333 -        "Login",                                              
      334 -        "Pengguna masuk ke sistem menggunakan email dan kata s
          -andi.",                                                       
      335 -        "Memiliki akun terdaftar",                            
      336 -      ]),                                                     
      337 -      dataRow([                                               
      338 -        "UC-03",                                              
      339 -        "Logout",                                             
      340 -        "Pengguna mengakhiri sesi aktif dan keluar dari sistem
          -.",                                                           
      341 -        "Sudah login",                                        
      342 -      ]),                                                     
      343 -      dataRow([                                               
      344 -        "UC-04",                                              
      345 -        "Membuat Workspace",                                  
      346 -        "Pengguna membuat Workspace baru untuk mengelompokkan 
          -tugas.",                                                      
      347 -        "Sudah login",                                        
      348 -      ]),                                                     
      349 -      dataRow([                                               
      350 -        "UC-05",                                              
      351 -        "Mengubah Workspace",                                 
      352 -        "Pengguna mengubah nama Workspace yang sudah ada.",   
      353 -        "Sudah login, memiliki Workspace",                    
      354 -      ]),                                                     
      355 -      dataRow([                                               
      356 -        "UC-06",                                              
      357 -        "Menghapus Workspace",                                
      358 -        "Pengguna menghapus Workspace beserta seluruh tugas di
          - dalamnya.",                                                  
      359 -        "Sudah login, memiliki Workspace",                    
      360 -      ]),                                                     
      361 -      dataRow([                                               
      362 -        "UC-07",                                              
      363 -        "Membuat Tugas",                                      
      364 -        "Pengguna menambahkan tugas baru pada Workspace yang d
          -ipilih.",                                                     
      365 -        "Sudah login, berada pada Workspace",                 
      366 -      ]),                                                     
      367 -      dataRow([                                               
      368 -        "UC-08",                                              
      369 -        "Melihat Tugas",                                      
      370 -        "Pengguna melihat detail tugas pada Kanban Board.",   
      371 -        "Sudah login, memiliki tugas",                        
      372 -      ]),                                                     
      373 -      dataRow([                                               
      374 -        "UC-09",                                              
      375 -        "Mengubah Tugas",                                     
      376 -        "Pengguna memperbarui informasi tugas (judul, deskrips
          -i, prioritas, tenggat waktu).",                               
      377 -        "Sudah login, memiliki tugas",                        
      378 -      ]),                                                     
      379 -      dataRow([                                               
      380 -        "UC-10",                                              
      381 -        "Menghapus Tugas",                                    
      382 -        "Pengguna menghapus tugas dari Workspace.",           
      383 -        "Sudah login, memiliki tugas",                        
      384 -      ]),                                                     
      385 -      dataRow([                                               
      386 -        "UC-11",                                              
      387 -        "Memindahkan Status Tugas",                           
      388 -        "Pengguna memindahkan tugas antar kolom status melalui
          - drag and drop.",                                             
      389 -        "Sudah login, memiliki tugas",                        
      390 -      ]),                                                     
      391 -      dataRow([                                               
      392 -        "UC-12",                                              
      393 -        "Memantau Status Tugas",                              
      394 -        "Pengguna melihat keseluruhan status tugas melalui tam
          -pilan Kanban Board.",                                         
      395 -        "Sudah login, berada pada Workspace",                 
      396 -      ]),                                                     
      251 +      // Auth                                                 
      252 +      dataRow(["UC-01", "Registrasi",                         
      253 +        "Pengguna membuat akun baru dengan mengisi email, nama
          +, dan kata sandi.", "Belum memiliki akun"]),                  
      254 +      dataRow(["UC-02", "Login Email",                        
      255 +        "Pengguna masuk ke sistem menggunakan email dan kata s
          +andi.", "Memiliki akun terdaftar"]),                          
      256 +      dataRow(["UC-03", "Login Google",                       
      257 +        "Pengguna masuk ke sistem melalui akun Google (OAuth 2
          +.0).", "Memiliki akun Google"]),                              
      258 +      dataRow(["UC-04", "Refresh Token",                      
      259 +        "Sistem memperbarui access token yang kedaluwarsa meng
          +gunakan refresh token.", "Memiliki refresh token valid"]),    
      260 +      dataRow(["UC-05", "Logout",                             
      261 +        "Pengguna mengakhiri sesi aktif dan sistem menghapus c
          +ookie autentikasi.", "Sudah login"]),                         
      262 +      // Board                                                
      263 +      dataRow(["UC-06", "Membuat Board",                      
      264 +        "Pengguna membuat Board baru. Sistem otomatis membuat 
          +kolom Todo, Doing, Done.", "Sudah login"]),                   
      265 +      dataRow(["UC-07", "Melihat Daftar Board",               
      266 +        "Pengguna melihat seluruh Board miliknya, dapat dicari
          + berdasarkan nama.", "Sudah login"]),                         
      267 +      dataRow(["UC-08", "Membuka Board",                      
      268 +        "Pengguna membuka Board dan melihat Kanban Board beser
          +ta seluruh kolom dan tugas.", "Sudah login, memiliki Board"]),
      269 +      dataRow(["UC-09", "Mengubah Nama Board",                
      270 +        "Pengguna mengubah nama Board aktif.", "Sudah login, m
          +emiliki Board"]),                                             
      271 +      dataRow(["UC-10", "Menghapus Board",                    
      272 +        "Pengguna menghapus Board beserta seluruh kolom dan tu
          +gas di dalamnya (cascade delete).", "Sudah login, memiliki Boa
          +rd"]),                                                        
      273 +      // Column                                               
      274 +      dataRow(["UC-11", "Menambah Kolom",                     
      275 +        "Pengguna menambahkan kolom baru pada Board aktif deng
          +an nama dan tipe status.", "Sudah login, berada pada Board"]),
      276 +      dataRow(["UC-12", "Mengubah Kolom",                     
      277 +        "Pengguna mengubah nama dan tipe kolom.", "Sudah login
          +, memiliki kolom"]),                                          
      278 +      dataRow(["UC-13", "Menghapus Kolom",                    
      279 +        "Pengguna menghapus kolom beserta seluruh tugas di dal
          +amnya.", "Sudah login, memiliki kolom"]),                     
      280 +      dataRow(["UC-14", "Mengurutkan Ulang Kolom",            
      281 +        "Pengguna mengubah urutan kolom melalui drag and drop.
          +", "Sudah login, memiliki lebih dari satu kolom"]),           
      282 +      // Task                                                 
      283 +      dataRow(["UC-15", "Membuat Tugas",                      
      284 +        "Pengguna membuat tugas baru (title, description, prio
          +rity, dueDate) pada kolom yang dipilih.", "Sudah login, berada
          + pada Board"]),                                               
      285 +      dataRow(["UC-16", "Melihat Detail Tugas",               
      286 +        "Pengguna melihat detail tugas melalui modal.", "Sudah
          + login, memiliki tugas"]),                                    
      287 +      dataRow(["UC-17", "Mengubah Tugas",                     
      288 +        "Pengguna memperbarui informasi tugas. Sistem menghitu
          +ng ulang prioritas efektif jika prioritas atau tenggat waktu d
          +iubah.", "Sudah login, memiliki tugas"]),                     
      289 +      dataRow(["UC-18", "Menghapus Tugas",                    
      290 +        "Pengguna menghapus tugas dari Board.", "Sudah login, 
          +memiliki tugas"]),                                            
      291 +      dataRow(["UC-19", "Memindahkan Tugas Antar Kolom",      
      292 +        "Pengguna memindahkan tugas ke kolom berbeda melalui d
          +rag and drop (POST /tasks/:id/move).", "Sudah login, memiliki 
          +tugas"]),                                                     
      293 +      dataRow(["UC-20", "Mengurutkan Ulang Tugas",            
      294 +        "Pengguna mengubah urutan tugas dalam kolom yang sama 
          +melalui drag and drop (POST /tasks/:id/reorder).", "Sudah logi
          +n, memiliki tugas"]),                                         
      295 +      // Monitoring & Analytics                               
      296 +      dataRow(["UC-21", "Memantau Status Tugas",              
      297 +        "Pengguna melihat status tugas melalui posisi kartu pa
          +da Kanban Board.", "Sudah login, berada pada Board"]),        
      298 +      dataRow(["UC-22", "Melihat Dashboard",                  
      299 +        "Pengguna melihat statistik ringkasan, grafik tren pen
          +yelesaian, dan distribusi prioritas tugas.", "Sudah login"]), 
      300 +      dataRow(["UC-23", "Melihat Analitik",                   
      301 +        "Pengguna melihat analitik detail yang dapat difilter 
          +per Board dan rentang waktu.", "Sudah login"]),               
      302 +      dataRow(["UC-24", "Melihat Riwayat Aktivitas",          
      303 +        "Pengguna melihat timeline seluruh aktivitas tugas bes
          +erta heatmap dan statistik aktivitas.", "Sudah login"]),      
      304 +      // Profile                                              
      305 +      dataRow(["UC-25", "Memperbarui Profil",                 
      306 +        "Pengguna mengubah nama tampilan.", "Sudah login"]),  
      307 +      dataRow(["UC-26", "Mengubah Kata Sandi",                
      308 +        "Pengguna mengubah kata sandi akun. Tidak tersedia unt
          +uk akun OAuth.", "Sudah login dengan akun lokal"]),           
      309      ],
      310    }),
      311    gap(),
      312  
      401 -  p(                                                          
      402 -    "[Gambar 4.1 Use Case Diagram — sisipkan diagram di sini]"
          -,                                                             
      403 -    { italics: true, color: "888888" }                        
      404 -  ),                                                          
      405 -  gap(),                                                      
      313 +  placeholder("[Gambar 4.1 Use Case Diagram — sisipkan diagram
          + di sini]"),                                                  
      314  
      407 -  // ── 4.3.2 ────────────────────────────────────────────────
          -─────────────────                                             
      315 +  // ─── 4.3.2 ───────────────────────────────────────────────
          +────────────────                                              
      316    h3("4.3.2 Activity Diagram Registrasi"),
      317    p(
      410 -    "Activity diagram registrasi menggambarkan alur aktivitas 
          -yang terjadi ketika pengguna melakukan " +                    
      411 -      "pendaftaran akun baru pada sistem. Alur dimulai ketika 
          -pengguna mengakses halaman registrasi dan " +                 
      412 -      "mengisi formulir dengan data yang diperlukan."         
      318 +    "Activity diagram registrasi menggambarkan alur aktivitas 
          +ketika pengguna baru membuat akun " +                         
      319 +    "pada aplikasi TaskFlow. Pengguna mengisi formulir registr
          +asi yang dikirim ke endpoint " +                              
      320 +    "POST /auth/register. Sistem memvalidasi data, memeriksa k
          +eunikan email, mengenkripsi kata " +                          
      321 +    "sandi menggunakan bcrypt, menyimpan data pengguna, lalu m
          +enerbitkan pasangan access token " +                          
      322 +    "dan refresh token yang dikirim sebagai cookie HTTP-only d
          +an body respons."                                             
      323    ),
      324    gap(),
      325  
      416 -  sectionLabel("Tabel 4.5 Alur Aktivitas Registrasi"),        
      326 +  caption("Tabel 4.5 Alur Aktivitas Registrasi"),             
      327    new Table({
      328      width: { size: 100, type: WidthType.PERCENTAGE },
      329      rows: [
      330        headerRow(["Langkah", "Pengguna", "Sistem"]),
      421 -      dataRow(["1", "Membuka halaman registrasi", "-"]),      
      422 -      dataRow(["2", "Mengisi formulir (email, nama, kata sandi
          -)", "-"]),                                                    
      331 +      dataRow(["1", "Membuka halaman /register", "-"]),       
      332 +      dataRow(["2", "Mengisi formulir (nama, email, kata sandi
          +)", "-"]),                                                    
      333        dataRow(["3", "Menekan tombol Daftar", "-"]),
      424 -      dataRow(["4", "-", "Memvalidasi kelengkapan dan format d
          -ata"]),                                                       
      425 -      dataRow([                                               
      426 -        "4a",                                                 
      427 -        "Menerima pesan kesalahan validasi",                  
      428 -        "Menampilkan pesan kesalahan jika data tidak valid",  
      429 -      ]),                                                     
      430 -      dataRow(["5", "-", "Memeriksa keunikan email pada basis 
          -data"]),                                                      
      431 -      dataRow([                                               
      432 -        "5a",                                                 
      433 -        "Menerima pesan email sudah terdaftar",               
      434 -        "Mengembalikan error jika email sudah terdaftar",     
      435 -      ]),                                                     
      436 -      dataRow(["6", "-", "Mengenkripsi kata sandi menggunakan 
          -bcrypt"]),                                                    
      437 -      dataRow(["7", "-", "Menyimpan data pengguna ke basis dat
          -a"]),                                                         
      438 -      dataRow([                                               
      439 -        "8",                                                  
      440 -        "Diarahkan ke halaman dashboard",                     
      441 -        "Menerbitkan access token dan refresh token",         
      442 -      ]),                                                     
      334 +      dataRow(["4", "-", "Memvalidasi data (class-validator: I
          +sString, IsEmail, Length)"]),                                 
      335 +      dataRow(["4a", "Menerima pesan kesalahan validasi", "Men
          +gembalikan HTTP 400 Bad Request jika data tidak valid"]),     
      336 +      dataRow(["5", "-", "Memeriksa keunikan email pada tabel 
          +users"]),                                                     
      337 +      dataRow(["5a", "Menerima pesan email sudah terdaftar", "
          +Mengembalikan HTTP 400 jika email sudah digunakan"]),         
      338 +      dataRow(["6", "-", "Mengenkripsi kata sandi menggunakan 
          +bcrypt dengan SALT_ROUND konfigurasi"]),                      
      339 +      dataRow(["7", "-", "Menyimpan data pengguna baru ke tabe
          +l users dengan provider='local'"]),                           
      340 +      dataRow(["8", "-", "Menerbitkan access token (JWT, exp 1
          +5 menit) dan refresh token (exp 7 hari)"]),                   
      341 +      dataRow(["9", "-", "Menyimpan refresh token ke tabel ref
          +resh_tokens beserta IP dan user-agent"]),                     
      342 +      dataRow(["10", "-", "Mengatur cookie HTTP-only: access_t
          +oken (maxAge 15 menit), refresh_token (maxAge 7 hari)"]),     
      343 +      dataRow(["11", "Diarahkan ke halaman /dashboard", "Menge
          +mbalikan HTTP 201 dengan data pengguna dan token"]),          
      344      ],
      345    }),
      346    gap(),
      347  
      447 -  p(                                                          
      448 -    "[Gambar 4.2 Activity Diagram Registrasi — sisipkan diagra
          -m di sini]",                                                  
      449 -    { italics: true, color: "888888" }                        
      450 -  ),                                                          
      451 -  gap(),                                                      
      348 +  placeholder("[Gambar 4.2 Activity Diagram Registrasi — sisip
          +kan diagram di sini]"),                                       
      349  
      453 -  // ── 4.3.3 ────────────────────────────────────────────────
          -─────────────────                                             
      350 +  // ─── 4.3.3 ───────────────────────────────────────────────
          +────────────────                                              
      351    h3("4.3.3 Activity Diagram Login"),
      352    p(
      456 -    "Activity diagram login menggambarkan alur aktivitas ketik
          -a pengguna yang telah memiliki akun terdaftar " +             
      457 -      "melakukan proses masuk ke dalam sistem. Sistem mendukun
          -g dua mekanisme login, yaitu menggunakan " +                  
      458 -      "email dan kata sandi, serta melalui akun Google (OAuth 
          -2.0)."                                                        
      353 +    "Activity diagram login menggambarkan alur aktivitas ketik
          +a pengguna yang sudah memiliki akun " +                       
      354 +    "melakukan proses masuk ke dalam sistem. Sistem mendukung 
          +dua mekanisme login: email/kata sandi " +                     
      355 +    "(local) dan Google OAuth 2.0. Alur di bawah menggambarkan
          + login dengan email dan kata sandi " +                        
      356 +    "melalui endpoint POST /auth/login."                      
      357    ),
      358    gap(),
      359  
      462 -  sectionLabel("Tabel 4.6 Alur Aktivitas Login"),             
      360 +  caption("Tabel 4.6 Alur Aktivitas Login"),                  
      361    new Table({
      362      width: { size: 100, type: WidthType.PERCENTAGE },
      363      rows: [
      364        headerRow(["Langkah", "Pengguna", "Sistem"]),
      467 -      dataRow(["1", "Membuka halaman login", "-"]),           
      365 +      dataRow(["1", "Membuka halaman /login", "-"]),          
      366        dataRow(["2", "Mengisi email dan kata sandi", "-"]),
      367        dataRow(["3", "Menekan tombol Masuk", "-"]),
      470 -      dataRow(["4", "-", "Memvalidasi format email dan keberad
          -aan akun"]),                                                  
      471 -      dataRow([                                               
      472 -        "4a",                                                 
      473 -        "Menerima pesan kredensial tidak valid",              
      474 -        "Mengembalikan error jika akun tidak ditemukan",      
      475 -      ]),                                                     
      476 -      dataRow(["5", "-", "Memverifikasi kata sandi dengan hash
          - bcrypt"]),                                                   
      477 -      dataRow([                                               
      478 -        "5a",                                                 
      479 -        "Menerima pesan kata sandi salah",                    
      480 -        "Mengembalikan error jika kata sandi tidak cocok",    
      481 -      ]),                                                     
      482 -      dataRow([                                               
      483 -        "6",                                                  
      484 -        "-",                                                  
      485 -        "Menerbitkan access token (JWT) dan refresh token",   
      486 -      ]),                                                     
      487 -      dataRow([                                               
      488 -        "7",                                                  
      489 -        "-",                                                  
      490 -        "Menyimpan refresh token ke basis data dan mengatur co
          -okie HTTP-only",                                              
      491 -      ]),                                                     
      492 -      dataRow(["8", "Diarahkan ke halaman dashboard", "-"]),  
      368 +      dataRow(["4", "-", "Memvalidasi format email dan data ma
          +sukan"]),                                                     
      369 +      dataRow(["4a", "Menerima pesan validasi gagal", "Mengemb
          +alikan HTTP 400 jika format tidak valid"]),                   
      370 +      dataRow(["5", "-", "Mencari pengguna berdasarkan email d
          +i tabel users"]),                                             
      371 +      dataRow(["5a", "Menerima pesan akun tidak ditemukan", "M
          +engembalikan HTTP 401 Unauthorized jika akun tidak ada"]),    
      372 +      dataRow(["6", "-", "Memverifikasi kata sandi menggunakan
          + bcrypt.compare()"]),                                         
      373 +      dataRow(["6a", "Menerima pesan kata sandi salah", "Menge
          +mbalikan HTTP 401 jika kata sandi tidak cocok"]),             
      374 +      dataRow(["6b", "-", "Menolak login jika akun adalah akun
          + Google OAuth (provider='google')"]),                         
      375 +      dataRow(["7", "-", "Menerbitkan access token (JWT) dan r
          +efresh token baru"]),                                         
      376 +      dataRow(["8", "-", "Menyimpan refresh token ke tabel ref
          +resh_tokens"]),                                               
      377 +      dataRow(["9", "-", "Mengatur cookie HTTP-only access_tok
          +en dan refresh_token"]),                                      
      378 +      dataRow(["10", "Diarahkan ke halaman /dashboard", "Menge
          +mbalikan HTTP 200 dengan accessToken dan refreshToken"]),     
      379      ],
      380    }),
      381    gap(),
      382  
      497 -  p(                                                          
      498 -    "[Gambar 4.3 Activity Diagram Login — sisipkan diagram di 
          -sini]",                                                       
      499 -    { italics: true, color: "888888" }                        
      500 -  ),                                                          
      501 -  gap(),                                                      
      383 +  placeholder("[Gambar 4.3 Activity Diagram Login — sisipkan d
          +iagram di sini]"),                                            
      384  
      503 -  // ── 4.3.4 ────────────────────────────────────────────────
          -─────────────────                                             
      385 +  // ─── 4.3.4 ───────────────────────────────────────────────
          +────────────────                                              
      386    h3("4.3.4 Activity Diagram Kelola Workspace"),
      387    p(
      506 -    "Activity diagram kelola Workspace menggambarkan alur akti
          -vitas pembuatan, perubahan, dan penghapusan " +               
      507 -      "Workspace. Workspace merupakan wadah pribadi pengguna u
          -ntuk mengelompokkan tugas berdasarkan mata " +                
      508 -      "kuliah, proyek, atau kebutuhan tertentu. Seluruh operas
          -i Workspace hanya dapat dilakukan oleh " +                    
      509 -      "pengguna yang telah terautentikasi."                   
      388 +    "Activity diagram kelola Workspace (Board) menggambarkan a
          +lur aktivitas pembuatan, perubahan " +                        
      389 +    "nama, dan penghapusan Board. Seluruh endpoint Board mengg
          +unakan JwtAuthGuard yang memvalidasi " +                      
      390 +    "Bearer token dari header Authorization. Setiap operasi me
          +mvalidasi kepemilikan Board " +                               
      391 +    "(assertOwnership) sebelum melakukan perubahan."          
      392    ),
      393    gap(),
      394  
      513 -  sectionLabel("Tabel 4.7 Alur Aktivitas Pembuatan Workspace")
          -,                                                             
      395 +  caption("Tabel 4.7 Alur Aktivitas Pembuatan Board"),        
      396    new Table({
      397      width: { size: 100, type: WidthType.PERCENTAGE },
      398      rows: [
      399        headerRow(["Langkah", "Pengguna", "Sistem"]),
      518 -      dataRow(["1", "Menekan tombol Buat Workspace", "-"]),   
      519 -      dataRow(["2", "Mengisi nama Workspace", "-"]),          
      400 +      dataRow(["1", "Menekan tombol New board", "-"]),        
      401 +      dataRow(["2", "Mengisi nama Board pada modal (max 100 ka
          +rakter)", "-"]),                                              
      402        dataRow(["3", "Menekan tombol Simpan", "-"]),
      521 -      dataRow(["4", "-", "Memvalidasi data masukan"]),        
      522 -      dataRow([                                               
      523 -        "5",                                                  
      524 -        "-",                                                  
      525 -        "Menyimpan Workspace baru ke basis data beserta tiga k
          -olom default (To Do, Doing, Done)",                           
      526 -      ]),                                                     
      527 -      dataRow([                                               
      528 -        "6",                                                  
      529 -        "Workspace baru tampil pada daftar Workspace",        
      530 -        "-",                                                  
      531 -      ]),                                                     
      403 +      dataRow(["4", "-", "Memvalidasi nama Board (IsString, Le
          +ngth 1–100)"]),                                               
      404 +      dataRow(["5", "-",                                      
      405 +        "Menyimpan Board baru ke tabel boards beserta tiga kol
          +om default: Todo (TODO, position 0), Doing (IN_PROGRESS, posit
          +ion 1), Done (DONE, position 2) — semua dalam satu transaksi"]
          +),                                                            
      406 +      dataRow(["6", "Browser diarahkan ke halaman /boards/:id 
          +(Kanban Board)", "Mengembalikan Board dengan kolom-kolom defau
          +lt"]),                                                        
      407      ],
      408    }),
      409    gap(),
      410  
      536 -  sectionLabel("Tabel 4.8 Alur Aktivitas Perubahan Workspace")
          -,                                                             
      411 +  caption("Tabel 4.8 Alur Aktivitas Perubahan Nama Board"),   
      412    new Table({
      413      width: { size: 100, type: WidthType.PERCENTAGE },
      414      rows: [
      415        headerRow(["Langkah", "Pengguna", "Sistem"]),
      541 -      dataRow(["1", "Memilih Workspace yang akan diubah", "-"]
          -),                                                            
      542 -      dataRow(["2", "Menekan opsi Edit Workspace", "-"]),     
      543 -      dataRow(["3", "Mengubah nama Workspace", "-"]),         
      544 -      dataRow(["4", "Menekan tombol Simpan", "-"]),           
      545 -      dataRow(["5", "-", "Memvalidasi kepemilikan Workspace ol
          -eh pengguna"]),                                               
      546 -      dataRow([                                               
      547 -        "6",                                                  
      548 -        "-",                                                  
      549 -        "Memperbarui data Workspace pada basis data",         
      550 -      ]),                                                     
      551 -      dataRow([                                               
      552 -        "7",                                                  
      553 -        "Nama Workspace diperbarui pada tampilan",            
      554 -        "-",                                                  
      555 -      ]),                                                     
      416 +      dataRow(["1", "Membuka menu aksi Board → pilih Rename bo
          +ard", "-"]),                                                  
      417 +      dataRow(["2", "Mengubah nama Board pada modal", "-"]),  
      418 +      dataRow(["3", "Menekan tombol Save changes", "-"]),     
      419 +      dataRow(["4", "-", "Memvalidasi kepemilikan Board oleh p
          +engguna (assertOwnership)"]),                                 
      420 +      dataRow(["4a", "Menerima error", "Mengembalikan HTTP 403
          + Forbidden jika Board bukan milik pengguna"]),                
      421 +      dataRow(["5", "-", "Memperbarui kolom name pada tabel bo
          +ards"]),                                                      
      422 +      dataRow(["6", "Nama Board diperbarui pada tampilan", "Me
          +ngembalikan data Board yang diperbarui"]),                    
      423      ],
      424    }),
      425    gap(),
      426  
      560 -  sectionLabel("Tabel 4.9 Alur Aktivitas Penghapusan Workspace
          -"),                                                           
      427 +  caption("Tabel 4.9 Alur Aktivitas Penghapusan Board"),      
      428    new Table({
      429      width: { size: 100, type: WidthType.PERCENTAGE },
      430      rows: [
      431        headerRow(["Langkah", "Pengguna", "Sistem"]),
      565 -      dataRow(["1", "Memilih Workspace yang akan dihapus", "-"
          -]),                                                           
      566 -      dataRow(["2", "Menekan opsi Hapus Workspace", "-"]),    
      567 -      dataRow(["3", "Mengonfirmasi penghapusan", "-"]),       
      568 -      dataRow(["4", "-", "Memvalidasi kepemilikan Workspace ol
          -eh pengguna"]),                                               
      569 -      dataRow([                                               
      570 -        "5",                                                  
      571 -        "-",                                                  
      572 -        "Menghapus Workspace beserta seluruh tugas di dalamnya
          - (cascade delete)",                                           
      573 -      ]),                                                     
      574 -      dataRow(["6", "Workspace hilang dari daftar Workspace", 
          -"-"]),                                                        
      432 +      dataRow(["1", "Membuka menu aksi Board → pilih Delete bo
          +ard", "-"]),                                                  
      433 +      dataRow(["2", "Mengonfirmasi penghapusan pada dialog kon
          +firmasi", "-"]),                                              
      434 +      dataRow(["3", "-", "Memvalidasi kepemilikan Board (asser
          +tOwnership)"]),                                               
      435 +      dataRow(["4", "-",                                      
      436 +        "Menghapus Board dari tabel boards. Cascade delete oto
          +matis menghapus seluruh columns, tasks, dan activities yang te
          +rkait"]),                                                     
      437 +      dataRow(["5", "Browser diarahkan ke halaman /boards", "M
          +engembalikan { id, deleted: true }"]),                        
      438      ],
      439    }),
      440    gap(),
      441  
      579 -  p(                                                          
      580 -    "[Gambar 4.4 Activity Diagram Kelola Workspace — sisipkan 
          -diagram di sini]",                                            
      581 -    { italics: true, color: "888888" }                        
      582 -  ),                                                          
      583 -  gap(),                                                      
      442 +  placeholder("[Gambar 4.4 Activity Diagram Kelola Workspace —
          + sisipkan diagram di sini]"),                                 
      443  
      585 -  // ── 4.3.5 ────────────────────────────────────────────────
          -─────────────────                                             
      444 +  // ─── 4.3.5 ───────────────────────────────────────────────
          +────────────────                                              
      445    h3("4.3.5 Activity Diagram Kelola Tugas"),
      446    p(
      588 -    "Activity diagram kelola tugas menggambarkan alur CRUD (Cr
          -eate, Read, Update, Delete) yang dapat " +                    
      589 -      "dilakukan pengguna terhadap tugas pada Workspace yang d
          -ipilih. Setiap tugas memiliki atribut judul, " +              
      590 -      "deskripsi, prioritas (Low, Medium, High), dan tenggat w
          -aktu (opsional)."                                             
      447 +    "Activity diagram kelola tugas menggambarkan alur CRUD tug
          +as pada Board. Tugas dibuat pada kolom " +                    
      448 +    "tertentu dan secara otomatis ditempatkan di posisi terakh
          +ir kolom tersebut (position = count). " +                     
      449 +    "Sistem juga menerapkan mekanisme eskalasi prioritas (prio
          +rity escalation) saat tugas dibuat atau " +                   
      450 +    "diperbarui: apabila tugas memiliki tenggat waktu yang dek
          +at, prioritas efektif (priority) dapat " +                    
      451 +    "dinaikkan secara otomatis di atas prioritas dasar (basePr
          +iority) yang ditetapkan pengguna. " +                         
      452 +    "Setiap operasi CRUD mencatat aktivitas ke tabel activitie
          +s."                                                           
      453    ),
      454    gap(),
      455  
      594 -  sectionLabel("Tabel 4.10 Alur Aktivitas CRUD Tugas"),       
      456 +  caption("Tabel 4.10 Alur Aktivitas CRUD Tugas"),            
      457    new Table({
      458      width: { size: 100, type: WidthType.PERCENTAGE },
      459      rows: [
      598 -      headerRow(["Operasi", "Langkah Pengguna", "Respons Siste
          -m"]),                                                         
      599 -      dataRow([                                               
      600 -        "Create",                                             
      601 -        "Membuka form tambah tugas → mengisi judul, deskripsi,
          - prioritas, tenggat waktu → menekan Simpan",                  
      602 -        "Memvalidasi data → menyimpan tugas ke basis data → tu
          -gas muncul pada kolom To Do di Kanban Board",                 
      603 -      ]),                                                     
      604 -      dataRow([                                               
      605 -        "Read",                                               
      460 +      headerRow(["Operasi", "Endpoint", "Langkah Pengguna", "R
          +espons Sistem"]),                                             
      461 +      dataRow(["Create",                                      
      462 +        "POST /tasks",                                        
      463 +        "Menekan tombol tambah tugas → mengisi title, descript
          +ion, priority, dueDate → menekan Simpan",                     
      464 +        "Validasi data → hitung posisi (count tugas di kolom) 
          +→ terapkan eskalasi prioritas → simpan tugas → log TASK_CREATE
          +D → tugas muncul di kolom target"]),                          
      465 +      dataRow(["Read",                                        
      466 +        "GET /tasks/:id",                                     
      467          "Menekan kartu tugas pada Kanban Board",
      607 -        "Menampilkan detail tugas (judul, deskripsi, prioritas
          -, tenggat waktu, status)",                                    
      608 -      ]),                                                     
      609 -      dataRow([                                               
      610 -        "Update",                                             
      611 -        "Membuka detail tugas → mengubah informasi yang diperl
          -ukan → menekan Simpan",                                       
      612 -        "Memvalidasi kepemilikan dan data → memperbarui tugas 
          -pada basis data → tampilan diperbarui",                       
      613 -      ]),                                                     
      614 -      dataRow([                                               
      615 -        "Delete",                                             
      616 -        "Membuka detail tugas → menekan tombol Hapus → mengonf
          -irmasi penghapusan",                                          
      617 -        "Memvalidasi kepemilikan → menghapus tugas dari basis 
          -data → kartu tugas hilang dari Kanban Board",                 
      618 -      ]),                                                     
      468 +        "Validasi kepemilikan → menampilkan detail tugas pada 
          +modal"]),                                                     
      469 +      dataRow(["Update",                                      
      470 +        "PATCH /tasks/:id",                                   
      471 +        "Membuka modal detail → mengubah informasi → menekan S
          +impan",                                                       
      472 +        "Validasi kepemilikan → hitung ulang priority efektif 
          +jika priority/dueDate berubah → update basis data → log TASK_U
          +PDATED → tampilan diperbarui"]),                              
      473 +      dataRow(["Delete",                                      
      474 +        "DELETE /tasks/:id",                                  
      475 +        "Membuka modal detail → menekan tombol Hapus → mengonf
          +irmasi",                                                      
      476 +        "Validasi kepemilikan → hapus tugas → geser posisi tug
          +as di bawahnya (position - 1) dalam transaksi → log TASK_DELET
          +ED → kartu hilang dari Board"]),                              
      477      ],
      478    }),
      479    gap(),
      480  
      623 -  p(                                                          
      624 -    "[Gambar 4.5 Activity Diagram Kelola Tugas — sisipkan diag
          -ram di sini]",                                                
      625 -    { italics: true, color: "888888" }                        
      626 -  ),                                                          
      627 -  gap(),                                                      
      481 +  placeholder("[Gambar 4.5 Activity Diagram Kelola Tugas — sis
          +ipkan diagram di sini]"),                                     
      482  
      629 -  // ── 4.3.6 ────────────────────────────────────────────────
          -─────────────────                                             
      483 +  // ─── 4.3.6 ───────────────────────────────────────────────
          +────────────────                                              
      484    h3("4.3.6 Activity Diagram Perubahan Status Tugas"),
      485    p(
      632 -    "Activity diagram perubahan status tugas menggambarkan pro
          -ses perpindahan tugas antar kolom pada " +                    
      633 -      "Kanban Board. Perpindahan dilakukan melalui mekanisme d
          -rag and drop, di mana pengguna menyeret " +                   
      634 -      "kartu tugas dari kolom asal ke kolom tujuan. Sistem men
          -dukung perpindahan ke seluruh arah, " +                       
      635 -      "yaitu dari To Do ke Doing, Doing ke Done, maupun sebali
          -knya."                                                        
      486 +    "Activity diagram perubahan status tugas menggambarkan dua
          + skenario perpindahan tugas pada " +                          
      487 +    "Kanban Board yang diimplementasikan melalui library vue-d
          +raggable-plus. Sistem membedakan " +                          
      488 +    "dua jenis operasi: (1) perpindahan tugas ke kolom berbeda
          + (Move), dan (2) pengurutan ulang " +                         
      489 +    "tugas dalam kolom yang sama (Reorder). Frontend menerapka
          +n optimistic UI update sehingga " +                           
      490 +    "tampilan diperbarui langsung sebelum respons server diter
          +ima; jika server mengembalikan error, " +                     
      491 +    "sistem melakukan refetch otomatis untuk menyinkronkan kem
          +bali."                                                        
      492    ),
      493    gap(),
      494  
      639 -  sectionLabel("Tabel 4.11 Alur Aktivitas Perubahan Status Tug
          -as"),                                                         
      495 +  caption("Tabel 4.11 Alur Aktivitas Perpindahan Tugas Antar K
          +olom (Move)"),                                                
      496    new Table({
      497      width: { size: 100, type: WidthType.PERCENTAGE },
      498      rows: [
      643 -      headerRow(["Langkah", "Pengguna", "Sistem"]),           
      644 -      dataRow(["1", "Menyeret kartu tugas dari kolom asal", "-
          -"]),                                                          
      645 -      dataRow([                                               
      646 -        "2",                                                  
      647 -        "Melepaskan kartu tugas pada kolom tujuan",           
      648 -        "-",                                                  
      649 -      ]),                                                     
      650 -      dataRow([                                               
      651 -        "3",                                                  
      652 -        "-",                                                  
      653 -        "Mendeteksi kolom tujuan dan posisi baru kartu tugas",
      654 -      ]),                                                     
      655 -      dataRow([                                               
      656 -        "4",                                                  
      657 -        "-",                                                  
      658 -        "Memvalidasi kepemilikan tugas dan Workspace oleh peng
          -guna",                                                        
      659 -      ]),                                                     
      660 -      dataRow([                                               
      661 -        "5",                                                  
      662 -        "-",                                                  
      663 -        "Memperbarui kolom (columnId) dan posisi tugas pada ba
          -sis data",                                                    
      664 -      ]),                                                     
      665 -      dataRow([                                               
      666 -        "6",                                                  
      667 -        "-",                                                  
      668 -        "Mencatat aktivitas perpindahan (TASK_MOVED) pada tabe
          -l activities",                                                
      669 -      ]),                                                     
      670 -      dataRow([                                               
      671 -        "7",                                                  
      672 -        "Kartu tugas tampil pada kolom tujuan dengan status ya
          -ng diperbarui",                                               
      673 -        "-",                                                  
      674 -      ]),                                                     
      499 +      headerRow(["Langkah", "Pengguna / Frontend", "Sistem (Ba
          +ckend)"]),                                                    
      500 +      dataRow(["1", "Menyeret kartu tugas dari kolom asal ke k
          +olom tujuan yang berbeda", "-"]),                             
      501 +      dataRow(["2", "Melepaskan kartu tugas pada kolom tujuan"
          +, "-"]),                                                      
      502 +      dataRow(["3", "Frontend memperbarui tampilan secara opti
          +mistic (kartu berpindah langsung)", "-"]),                    
      503 +      dataRow(["4", "Frontend memanggil POST /tasks/:id/move d
          +engan { targetColumnId, position }", "-"]),                   
      504 +      dataRow(["5", "-", "Validasi kepemilikan tugas dan kolom
          + tujuan"]),                                                   
      505 +      dataRow(["5a", "-", "Mengembalikan HTTP 400 jika kolom t
          +ujuan berada di Board berbeda"]),                             
      506 +      dataRow(["6", "-",                                      
      507 +        "Dalam transaksi: (a) geser posisi tugas di kolom asal
          +, (b) geser posisi di kolom tujuan, (c) update columnId dan po
          +sition tugas"]),                                              
      508 +      dataRow(["7", "-", "Log aktivitas TASK_MOVED: { fromColu
          +mnId, toColumnId, fromPosition, toPosition }"]),              
      509 +      dataRow(["8", "Tampilan tetap sesuai posisi baru", "Meng
          +embalikan data tugas yang diperbarui"]),                      
      510 +      dataRow(["8a", "Frontend refetch Board jika server error
          +", "-"]),                                                     
      511      ],
      512    }),
      513    gap(),
      514  
      679 -  p(                                                          
      680 -    "[Gambar 4.6 Activity Diagram Perubahan Status Tugas — sis
          -ipkan diagram di sini]",                                      
      681 -    { italics: true, color: "888888" }                        
      682 -  ),                                                          
      515 +  caption("Tabel 4.12 Alur Aktivitas Pengurutan Ulang Tugas da
          +lam Kolom (Reorder)"),                                        
      516 +  new Table({                                                 
      517 +    width: { size: 100, type: WidthType.PERCENTAGE },         
      518 +    rows: [                                                   
      519 +      headerRow(["Langkah", "Pengguna / Frontend", "Sistem (Ba
          +ckend)"]),                                                    
      520 +      dataRow(["1", "Menyeret kartu tugas ke posisi baru dalam
          + kolom yang sama", "-"]),                                     
      521 +      dataRow(["2", "Melepaskan kartu tugas", "-"]),          
      522 +      dataRow(["3", "Frontend memperbarui tampilan secara opti
          +mistic", "-"]),                                               
      523 +      dataRow(["4", "Frontend memanggil POST /tasks/:id/reorde
          +r dengan { position }", "-"]),                                
      524 +      dataRow(["5", "-", "Validasi kepemilikan tugas"]),      
      525 +      dataRow(["6", "-",                                      
      526 +        "Dalam transaksi: geser posisi tugas yang terpengaruh 
          +(increment/decrement), update posisi tugas yang dipindah"]),  
      527 +      dataRow(["7", "-", "Log aktivitas TASK_REORDERED: { colu
          +mnId, fromPosition, toPosition }"]),                          
      528 +    ],                                                        
      529 +  }),                                                         
      530    gap(),
      531  
      685 -  // ── 4.3.7 ────────────────────────────────────────────────
          -─────────────────                                             
      532 +  placeholder("[Gambar 4.6 Activity Diagram Perubahan Status T
          +ugas — sisipkan diagram di sini]"),                           
      533 +                                                              
      534 +  // ─── 4.3.7 ───────────────────────────────────────────────
          +────────────────                                              
      535    h3("4.3.7 Class Diagram"),
      536    p(
      688 -    "Class diagram menggambarkan struktur statis sistem melalu
          -i kelas-kelas beserta atribut dan " +                         
      689 -      "hubungan antar kelas. Kelas-kelas berikut diidentifikas
          -i berdasarkan model data yang didefinisikan " +               
      690 -      "dalam skema Prisma dan arsitektur layanan backend."    
      537 +    "Class diagram menggambarkan struktur statis sistem berdas
          +arkan model data yang didefinisikan " +                       
      538 +    "dalam skema Prisma dan arsitektur service backend. Sistem
          + terdiri dari enam model utama " +                            
      539 +    "yang saling berelasi. Nama tabel basis data menggunakan s
          +nake_case sedangkan nama kelas " +                            
      540 +    "pada aplikasi menggunakan PascalCase sesuai konvensi Pris
          +ma."                                                          
      541    ),
      542    gap(),
      543  
      694 -  sectionLabel("Tabel 4.12 Deskripsi Class Diagram"),         
      544 +  caption("Tabel 4.13 Deskripsi Class Diagram"),              
      545    new Table({
      546      width: { size: 100, type: WidthType.PERCENTAGE },
      547      rows: [
      548        headerRow(["Kelas", "Atribut Utama", "Relasi"]),
      699 -      dataRow([                                               
      700 -        "User",                                               
      701 -        "id: UUID\nemail: String\npassword: String?\nname: Str
          -ing?\nprovider: String\ngoogleId: String?\navatarUrl: String?\
          -ncreatedAt: DateTime\nupdatedAt: DateTime",                   
      702 -        "1 User memiliki banyak Board (1..*)\n1 User memiliki 
          -banyak RefreshToken (1..*)",                                  
      703 -      ]),                                                     
      704 -      dataRow([                                               
      705 -        "Board (Workspace)",                                  
      706 -        "id: UUID\nname: String\ncreatedAt: DateTime\nupdatedA
          -t: DateTime\nuserId: UUID",                                   
      707 -        "Milik 1 User\n1 Board memiliki banyak Column (1..*)\n
          -1 Board memiliki banyak Activity (0..*)",                     
      708 -      ]),                                                     
      709 -      dataRow([                                               
      710 -        "Column",                                             
      711 -        "id: UUID\nname: String\nposition: Int\ntype: ColumnTy
          -pe (TODO|IN_PROGRESS|DONE)\nboardId: UUID",                   
      712 -        "Milik 1 Board\n1 Column memiliki banyak Task (0..*)",
      713 -      ]),                                                     
      714 -      dataRow([                                               
      715 -        "Task",                                               
      716 -        "id: UUID\ntitle: String\ndescription: String?\npriori
          -ty: TaskPriority\nbasePriority: TaskPriority\nposition: Int\nd
          -ueDate: DateTime?\ncreatedAt: DateTime\nupdatedAt: DateTime\nc
          -olumnId: UUID",                                               
      717 -        "Milik 1 Column\n1 Task memiliki banyak Activity (0..*
          -)",                                                           
      718 -      ]),                                                     
      719 -      dataRow([                                               
      720 -        "RefreshToken",                                       
      721 -        "id: UUID\ntoken: String\nuserId: UUID\nip: String\nde
          -vice: String\ncreatedAt: DateTime\nexpiresAt: DateTime\nrevoke
          -d: Boolean",                                                  
      722 -        "Milik 1 User",                                       
      723 -      ]),                                                     
      724 -      dataRow([                                               
      725 -        "Activity",                                           
      726 -        "id: UUID\naction: ActivityAction\nmetadata: JSON?\ncr
          -eatedAt: DateTime\nboardId: UUID\ntaskId: UUID?",             
      727 -        "Milik 1 Board\nReferensi opsional ke 1 Task",        
      728 -      ]),                                                     
      549 +      dataRow(["User",                                        
      550 +        "id: UUID (PK)\nemail: String (unique)\npassword: Stri
          +ng?\nname: String?\nprovider: String ('local'|'google')\ngoogl
          +eId: String?\navatarUrl: String?\ncreatedAt: DateTime\nupdated
          +At: DateTime",                                                
      551 +        "1 User → * RefreshToken\n1 User → * Board"]),        
      552 +      dataRow(["RefreshToken",                                
      553 +        "id: UUID (PK)\ntoken: String (unique)\nuserId: UUID (
          +FK)\nip: String\ndevice: String\ncreatedAt: DateTime\nexpiresA
          +t: DateTime\nrevoked: Boolean",                               
      554 +        "* RefreshToken → 1 User"]),                          
      555 +      dataRow(["Board",                                       
      556 +        "id: UUID (PK)\nname: String\nuserId: UUID (FK)\ncreat
          +edAt: DateTime\nupdatedAt: DateTime",                         
      557 +        "* Board → 1 User\n1 Board → * Column\n1 Board → * Act
          +ivity"]),                                                     
      558 +      dataRow(["Column",                                      
      559 +        "id: UUID (PK)\nname: String\nposition: Int\ntype: Col
          +umnType (TODO|IN_PROGRESS|DONE)\nboardId: UUID (FK)",         
      560 +        "* Column → 1 Board\n1 Column → * Task"]),            
      561 +      dataRow(["Task",                                        
      562 +        "id: UUID (PK)\ntitle: String\ndescription: String?\np
          +riority: TaskPriority (LOW|MEDIUM|HIGH)\nbasePriority: TaskPri
          +ority\nposition: Int\ndueDate: DateTime?\ncolumnId: UUID (FK)\
          +ncreatedAt: DateTime\nupdatedAt: DateTime",                   
      563 +        "* Task → 1 Column\n1 Task → * Activity (opsional)"]),
      564 +      dataRow(["Activity",                                    
      565 +        "id: UUID (PK)\naction: ActivityAction\n(TASK_CREATED|
          +TASK_UPDATED|\nTASK_MOVED|TASK_DELETED|\nTASK_REORDERED)\nmeta
          +data: JSON?\nboardId: UUID (FK)\ntaskId: UUID? (FK, SET NULL)\
          +ncreatedAt: DateTime",                                        
      566 +        "* Activity → 1 Board\n* Activity → 0..1 Task"]),     
      567      ],
      568    }),
      569    gap(),
      570  
      733 -  p(                                                          
      734 -    "[Gambar 4.7 Class Diagram — sisipkan diagram di sini]",  
      735 -    { italics: true, color: "888888" }                        
      736 -  ),                                                          
      737 -  gap(),                                                      
      571 +  placeholder("[Gambar 4.7 Class Diagram — sisipkan diagram di
          + sini]"),                                                     
      572  
      739 -  // ── 4.4 ──────────────────────────────────────────────────
          -────────────────                                              
      573 +  // ─── 4.4 ─────────────────────────────────────────────────
          +────────────────                                              
      574    h2("4.4 Perancangan Basis Data"),
      575    gap(),
      576  
      577    h3("4.4.1 Entity Relationship Diagram"),
      578    p(
      745 -    "Entity Relationship Diagram (ERD) menggambarkan relasi an
          -tar entitas yang terdapat dalam basis " +                     
      746 -      "data sistem. Sistem menggunakan basis data relasional P
          -ostgreSQL dengan enam entitas utama."                         
      579 +    "Entity Relationship Diagram (ERD) menggambarkan relasi an
          +tar entitas dalam basis data " +                              
      580 +    "PostgreSQL yang dikelola melalui Prisma ORM. Sistem memil
          +iki enam entitas utama dengan " +                             
      581 +    "relasi bertipe One-to-Many. Seluruh primary key menggunak
          +an tipe UUID. Relasi cascade " +                              
      582 +    "delete diterapkan pada hubungan Board → Column → Task seh
          +ingga penghapusan Board secara " +                            
      583 +    "otomatis menghapus seluruh data yang bergantung padanya."
      584    ),
      585    gap(),
      586  
      750 -  sectionLabel("Tabel 4.13 Entitas dan Relasi Basis Data"),   
      587 +  caption("Tabel 4.14 Relasi Antar Entitas Basis Data"),      
      588    new Table({
      589      width: { size: 100, type: WidthType.PERCENTAGE },
      590      rows: [
      754 -      headerRow(["Entitas", "Relasi", "Kardinalitas"]),       
      755 -      dataRow(["users", "memiliki refresh_tokens", "One-to-Man
          -y"]),                                                         
      756 -      dataRow(["users", "memiliki boards", "One-to-Many"]),   
      757 -      dataRow(["boards", "memiliki columns", "One-to-Many"]), 
      758 -      dataRow(["boards", "memiliki activities", "One-to-Many"]
          -),                                                            
      759 -      dataRow(["columns", "memiliki tasks", "One-to-Many"]),  
      760 -      dataRow(["tasks", "memiliki activities", "One-to-Many (o
          -psional)"]),                                                  
      591 +      headerRow(["Entitas Induk", "Entitas Anak", "Kardinalita
          +s", "On Delete"]),                                            
      592 +      dataRow(["users", "refresh_tokens", "One-to-Many", "Casc
          +ade"]),                                                       
      593 +      dataRow(["users", "boards", "One-to-Many", "Cascade"]), 
      594 +      dataRow(["boards", "columns", "One-to-Many", "Cascade"])
          +,                                                             
      595 +      dataRow(["boards", "activities", "One-to-Many", "Cascade
          +"]),                                                          
      596 +      dataRow(["columns", "tasks", "One-to-Many", "Cascade"]),
      597 +      dataRow(["tasks", "activities (task_id)", "One-to-Many (
          +opsional)", "Set Null"]),                                     
      598      ],
      599    }),
      600    gap(),
      601  
      765 -  p(                                                          
      766 -    "[Gambar 4.8 Entity Relationship Diagram — sisipkan diagra
          -m di sini]",                                                  
      767 -    { italics: true, color: "888888" }                        
      768 -  ),                                                          
      769 -  gap(),                                                      
      602 +  placeholder("[Gambar 4.8 Entity Relationship Diagram — sisip
          +kan diagram di sini]"),                                       
      603  
      604    h3("4.4.2 Struktur Tabel"),
      605    p(
      773 -    "Berikut adalah struktur tabel basis data yang digunakan d
          -alam sistem. Setiap tabel beserta " +                         
      774 -      "kolom, tipe data, dan keterangannya didefinisikan sebag
          -ai berikut."                                                  
      606 +    "Berikut adalah struktur lengkap tabel basis data sistem T
          +askFlow berdasarkan definisi " +                              
      607 +    "skema Prisma yang diimplementasikan."                    
      608    ),
      609    gap(),
      610  
      778 -  sectionLabel("Tabel 4.14 Struktur Tabel users"),            
      611 +  caption("Tabel 4.15 Struktur Tabel users"),                 
      612    new Table({
      613      width: { size: 100, type: WidthType.PERCENTAGE },
      614      rows: [
      615        headerRow(["Kolom", "Tipe Data", "Constraint", "Keterang
           an"]),
      783 -      dataRow(["id", "UUID", "PK", "Identifikasi unik pengguna
          -"]),                                                          
      616 +      dataRow(["id", "UUID", "PK, DEFAULT uuid()", "Identifika
          +si unik pengguna"]),                                          
      617        dataRow(["email", "VARCHAR", "UNIQUE, NOT NULL", "Alamat
            email pengguna"]),
      785 -      dataRow(["password", "VARCHAR", "NULLABLE", "Hash kata s
          -andi (null untuk akun OAuth)"]),                              
      618 +      dataRow(["password", "VARCHAR", "NULLABLE", "Hash bcrypt
          + (null untuk akun OAuth)"]),                                  
      619        dataRow(["name", "VARCHAR", "NULLABLE", "Nama tampilan p
           engguna"]),
      787 -      dataRow(["provider", "VARCHAR", "NOT NULL, DEFAULT 'loca
          -l'", "Penyedia identitas: local atau google"]),               
      788 -      dataRow(["google_id", "VARCHAR", "UNIQUE, NULLABLE", "ID
          - akun Google"]),                                              
      789 -      dataRow(["avatar_url", "VARCHAR", "NULLABLE", "URL foto 
          -profil"]),                                                    
      790 -      dataRow(["created_at", "TIMESTAMP", "NOT NULL", "Waktu p
          -embuatan akun"]),                                             
      791 -      dataRow(["updated_at", "TIMESTAMP", "NOT NULL", "Waktu p
          -embaruan terakhir"]),                                         
      620 +      dataRow(["provider", "VARCHAR", "NOT NULL, DEFAULT 'loca
          +l'", "'local' untuk email/password, 'google' untuk OAuth"]),  
      621 +      dataRow(["google_id", "VARCHAR", "UNIQUE, NULLABLE", "ID
          + akun Google OAuth"]),                                        
      622 +      dataRow(["avatar_url", "VARCHAR", "NULLABLE", "URL foto 
          +profil dari Google"]),                                        
      623 +      dataRow(["created_at", "TIMESTAMP", "NOT NULL, DEFAULT n
          +ow()", "Waktu pembuatan akun"]),                              
      624 +      dataRow(["updated_at", "TIMESTAMP", "NOT NULL, @updatedA
          +t", "Waktu pembaruan terakhir"]),                             
      625      ],
      626    }),
      627    gap(),
      628  
      796 -  sectionLabel("Tabel 4.15 Struktur Tabel refresh_tokens"),   
      629 +  caption("Tabel 4.16 Struktur Tabel refresh_tokens"),        
      630    new Table({
      631      width: { size: 100, type: WidthType.PERCENTAGE },
      632      rows: [
      633        headerRow(["Kolom", "Tipe Data", "Constraint", "Keterang
           an"]),
      634        dataRow(["id", "UUID", "PK", "Identifikasi unik token"])
           ,
      635        dataRow(["token", "VARCHAR", "UNIQUE, NOT NULL", "Nilai 
           refresh token"]),
      803 -      dataRow(["user_id", "UUID", "FK → users(id)", "Referensi
          - ke pengguna"]),                                              
      804 -      dataRow(["ip", "VARCHAR", "NOT NULL", "Alamat IP saat to
          -ken dibuat"]),                                                
      805 -      dataRow(["device", "VARCHAR", "NOT NULL", "Informasi per
          -angkat"]),                                                    
      636 +      dataRow(["user_id", "UUID", "FK → users(id), CASCADE", "
          +Pemilik token"]),                                             
      637 +      dataRow(["ip", "VARCHAR", "NOT NULL", "IP address saat t
          +oken dibuat"]),                                               
      638 +      dataRow(["device", "VARCHAR", "NOT NULL", "User-agent pe
          +rangkat"]),                                                   
      639        dataRow(["created_at", "TIMESTAMP", "NOT NULL", "Waktu t
           oken dibuat"]),
      807 -      dataRow(["expires_at", "TIMESTAMP", "NOT NULL", "Waktu k
          -edaluwarsa token"]),                                          
      640 +      dataRow(["expires_at", "TIMESTAMP", "NOT NULL, INDEX", "
          +Waktu kedaluwarsa (7 hari)"]),                                
      641        dataRow(["revoked", "BOOLEAN", "NOT NULL, DEFAULT false"
           , "Status pencabutan token"]),
      642      ],
      643    }),
      644    gap(),
      645  
      813 -  sectionLabel("Tabel 4.16 Struktur Tabel boards"),           
      646 +  caption("Tabel 4.17 Struktur Tabel boards"),                
      647    new Table({
      648      width: { size: 100, type: WidthType.PERCENTAGE },
      649      rows: [
      650        headerRow(["Kolom", "Tipe Data", "Constraint", "Keterang
           an"]),
      818 -      dataRow(["id", "UUID", "PK", "Identifikasi unik Workspac
          -e"]),                                                         
      819 -      dataRow(["name", "VARCHAR", "NOT NULL", "Nama Workspace"
          -]),                                                           
      820 -      dataRow(["user_id", "UUID", "FK → users(id), CASCADE", "
          -Pemilik Workspace"]),                                         
      651 +      dataRow(["id", "UUID", "PK", "Identifikasi unik Board"])
          +,                                                             
      652 +      dataRow(["name", "VARCHAR", "NOT NULL, max 100 karakter"
          +, "Nama Board"]),                                             
      653 +      dataRow(["user_id", "UUID", "FK → users(id), CASCADE, IN
          +DEX", "Pemilik Board"]),                                      
      654        dataRow(["created_at", "TIMESTAMP", "NOT NULL", "Waktu p
           embuatan"]),
      655        dataRow(["updated_at", "TIMESTAMP", "NOT NULL", "Waktu p
           embaruan terakhir"]),
      656      ],
      657    }),
      658    gap(),
      659  
      827 -  sectionLabel("Tabel 4.17 Struktur Tabel columns"),          
      660 +  caption("Tabel 4.18 Struktur Tabel columns"),               
      661    new Table({
      662      width: { size: 100, type: WidthType.PERCENTAGE },
      663      rows: [
      664        headerRow(["Kolom", "Tipe Data", "Constraint", "Keterang
           an"]),
      665        dataRow(["id", "UUID", "PK", "Identifikasi unik kolom"])
           ,
      833 -      dataRow(["name", "VARCHAR", "NOT NULL", "Nama kolom (To 
          -Do, Doing, Done)"]),                                          
      834 -      dataRow(["position", "INTEGER", "NOT NULL", "Urutan tamp
          -il kolom pada papan"]),                                       
      835 -      dataRow(["type", "ENUM", "NOT NULL, DEFAULT 'TODO'", "Ti
          -pe semantik: TODO, IN_PROGRESS, DONE"]),                      
      836 -      dataRow(["board_id", "UUID", "FK → boards(id), CASCADE",
          - "Referensi ke Workspace"]),                                  
      666 +      dataRow(["name", "VARCHAR", "NOT NULL, max 50 karakter",
          + "Nama kolom"]),                                              
      667 +      dataRow(["position", "INTEGER", "NOT NULL", "Urutan tamp
          +il kolom pada Board"]),                                       
      668 +      dataRow(["type", "ENUM(ColumnType)", "NOT NULL, DEFAULT 
          +'TODO'", "Tipe semantik: TODO, IN_PROGRESS, atau DONE"]),     
      669 +      dataRow(["board_id", "UUID", "FK → boards(id), CASCADE, 
          +INDEX", "Board tempat kolom berada"]),                        
      670      ],
      671    }),
      672    gap(),
      673  
      841 -  sectionLabel("Tabel 4.18 Struktur Tabel tasks"),            
      674 +  caption("Tabel 4.19 Struktur Tabel tasks"),                 
      675    new Table({
      676      width: { size: 100, type: WidthType.PERCENTAGE },
      677      rows: [
      678        headerRow(["Kolom", "Tipe Data", "Constraint", "Keterang
           an"]),
      679        dataRow(["id", "UUID", "PK", "Identifikasi unik tugas"])
           ,
      847 -      dataRow(["title", "VARCHAR", "NOT NULL", "Judul tugas"])
          -,                                                             
      848 -      dataRow(["description", "TEXT", "NULLABLE", "Deskripsi t
          -ugas"]),                                                      
      849 -      dataRow(["priority", "ENUM", "NOT NULL, DEFAULT 'MEDIUM'
          -", "Prioritas efektif: LOW, MEDIUM, HIGH"]),                  
      850 -      dataRow(["base_priority", "ENUM", "NOT NULL, DEFAULT 'ME
          -DIUM'", "Prioritas yang ditetapkan pengguna"]),               
      851 -      dataRow(["position", "INTEGER", "NOT NULL", "Urutan tamp
          -il pada kolom"]),                                             
      852 -      dataRow(["due_date", "TIMESTAMP", "NULLABLE", "Tenggat w
          -aktu tugas"]),                                                
      853 -      dataRow(["column_id", "UUID", "FK → columns(id), CASCADE
          -", "Kolom tempat tugas berada"]),                             
      680 +      dataRow(["title", "VARCHAR", "NOT NULL, max 200 karakter
          +", "Judul tugas"]),                                           
      681 +      dataRow(["description", "TEXT", "NULLABLE, max 2000 kara
          +kter", "Deskripsi tugas"]),                                   
      682 +      dataRow(["priority", "ENUM(TaskPriority)", "NOT NULL, DE
          +FAULT 'MEDIUM'", "Prioritas efektif yang ditampilkan (dapat di
          +naikkan otomatis)"]),                                         
      683 +      dataRow(["base_priority", "ENUM(TaskPriority)", "NOT NUL
          +L, DEFAULT 'MEDIUM'", "Prioritas yang ditetapkan pengguna seca
          +ra manual"]),                                                 
      684 +      dataRow(["position", "INTEGER", "NOT NULL", "Urutan tamp
          +il dalam kolom"]),                                            
      685 +      dataRow(["due_date", "TIMESTAMP", "NULLABLE, INDEX", "Te
          +nggat waktu tugas"]),                                         
      686 +      dataRow(["column_id", "UUID", "FK → columns(id), CASCADE
          +, INDEX", "Kolom tempat tugas berada (menentukan status)"]),  
      687        dataRow(["created_at", "TIMESTAMP", "NOT NULL", "Waktu p
           embuatan"]),
      688        dataRow(["updated_at", "TIMESTAMP", "NOT NULL", "Waktu p
           embaruan terakhir"]),
      689      ],
      690    }),
      691    gap(),
      692  
      860 -  sectionLabel("Tabel 4.19 Struktur Tabel activities"),       
      693 +  caption("Tabel 4.20 Struktur Tabel activities"),            
      694    new Table({
      695      width: { size: 100, type: WidthType.PERCENTAGE },
      696      rows: [
      697        headerRow(["Kolom", "Tipe Data", "Constraint", "Keterang
           an"]),
      698        dataRow(["id", "UUID", "PK", "Identifikasi unik aktivita
           s"]),
      866 -      dataRow(["action", "ENUM", "NOT NULL", "Jenis aksi: TASK
          -_CREATED, TASK_UPDATED, TASK_MOVED, TASK_DELETED, TASK_REORDER
          -ED"]),                                                        
      867 -      dataRow(["metadata", "JSONB", "NULLABLE", "Data tambahan
          - aksi (misal: posisi asal dan tujuan saat TASK_MOVED)"]),     
      868 -      dataRow(["board_id", "UUID", "FK → boards(id), CASCADE",
          - "Workspace tempat aktivitas terjadi"]),                      
      869 -      dataRow(["task_id", "UUID", "FK → tasks(id), SET NULL, N
          -ULLABLE", "Tugas yang terlibat"]),                            
      699 +      dataRow(["action", "ENUM(ActivityAction)", "NOT NULL",  
      700 +        "Jenis aksi: TASK_CREATED, TASK_UPDATED, TASK_MOVED, T
          +ASK_DELETED, TASK_REORDERED"]),                               
      701 +      dataRow(["metadata", "JSONB", "NULLABLE",               
      702 +        "Payload fleksibel per jenis aksi. Contoh TASK_MOVED: 
          +{ fromColumnId, toColumnId, fromPosition, toPosition }"]),    
      703 +      dataRow(["board_id", "UUID", "FK → boards(id), CASCADE, 
          +INDEX", "Board tempat aktivitas terjadi"]),                   
      704 +      dataRow(["task_id", "UUID", "FK → tasks(id), SET NULL, N
          +ULLABLE, INDEX",                                              
      705 +        "Tugas yang terlibat. SET NULL jika tugas dihapus agar
          + riwayat tetap tersimpan"]),                                  
      706        dataRow(["created_at", "TIMESTAMP", "NOT NULL", "Waktu a
           ktivitas dicatat"]),
      707      ],
      708    }),
      709    gap(),
      710  
      875 -  // ── 4.5 ──────────────────────────────────────────────────
          -────────────────                                              
      711 +  // ─── 4.5 ─────────────────────────────────────────────────
          +────────────────                                              
      712    h2("4.5 Perancangan Antarmuka"),
      713    p(
      878 -    "Perancangan antarmuka mendefinisikan tata letak dan kompo
          -nen utama setiap halaman sebelum " +                          
      879 -      "tahap implementasi dilakukan. Rancangan ini berfungsi s
          -ebagai acuan visual pengembangan " +                          
      880 -      "antarmuka sistem."                                     
      714 +    "Aplikasi TaskFlow terdiri dari beberapa halaman utama yan
          +g terbagi dalam dua layout: " +                               
      715 +    "layout publik (landing page, login, register) dan layout 
          +dashboard (dashboard, boards, " +                             
      716 +    "kanban board, analytics, activities, profile). Perancanga
          +n antarmuka berikut mendeskripsikan " +                       
      717 +    "komponen utama dan tujuan dari setiap halaman inti sistem
          +."                                                            
      718    ),
      719    gap(),
      720  
      721    h3("4.5.1 Halaman Registrasi"),
      722    p(
      886 -    "Halaman registrasi bertujuan menyediakan formulir bagi pe
          -ngguna baru untuk membuat akun " +                            
      887 -      "pada aplikasi. Komponen utama halaman ini meliputi: (1)
          - kolom masukan nama, (2) kolom masukan " +                    
      888 -      "email, (3) kolom masukan kata sandi, (4) kolom konfirma
          -si kata sandi, (5) tombol Daftar, " +                         
      889 -      "dan (6) tautan menuju halaman login bagi pengguna yang 
          -sudah memiliki akun. Rancangan antarmuka " +                  
      890 -      "halaman registrasi menampilkan formulir yang terpusat p
          -ada layar dengan latar belakang bersih " +                    
      891 -      "untuk meminimalkan gangguan visual. Validasi masukan di
          -tampilkan secara langsung di bawah " +                        
      892 -      "kolom yang bersangkutan."                              
      723 +    "Halaman registrasi (/register) bertujuan menyediakan form
          +ulir bagi pengguna baru untuk " +                             
      724 +    "membuat akun pada aplikasi TaskFlow. Komponen utama halam
          +an ini meliputi: " +                                          
      725 +    "(1) kolom masukan nama tampilan, (2) kolom masukan email,
          + (3) kolom masukan kata sandi, " +                            
      726 +    "(4) kolom konfirmasi kata sandi, (5) tombol Daftar, dan (
          +6) tautan menuju halaman login. " +                           
      727 +    "Rancangan antarmuka menampilkan formulir terpusat dengan 
          +AuthCard component dan validasi " +                           
      728 +    "masukan yang ditampilkan langsung di bawah kolom yang ber
          +sangkutan. Halaman ini menggunakan " +                        
      729 +    "layout publik (public.vue) dan hanya dapat diakses oleh p
          +engguna yang belum login (middleware guest)."                 
      730    ),
      731    gap(),
      732  
      896 -  p(                                                          
      897 -    "[Gambar 4.9 Rancangan Halaman Registrasi — sisipkan wiref
          -rame di sini]",                                               
      898 -    { italics: true, color: "888888" }                        
      899 -  ),                                                          
      900 -  gap(),                                                      
      733 +  placeholder("[Gambar 4.9 Rancangan Halaman Registrasi — sisi
          +pkan wireframe di sini]"),                                    
      734  
      735    h3("4.5.2 Halaman Login"),
      736    p(
      904 -    "Halaman login bertujuan mengautentikasi pengguna yang sud
          -ah memiliki akun agar dapat " +                               
      905 -      "mengakses sistem. Komponen utama halaman ini meliputi: 
          -(1) kolom masukan email, (2) kolom " +                        
      906 -      "masukan kata sandi, (3) tombol Masuk, (4) tombol masuk 
          -dengan Google (Google OAuth), dan " +                         
      907 -      "(5) tautan menuju halaman registrasi bagi pengguna yang
          - belum memiliki akun. Rancangan " +                           
      908 -      "antarmuka halaman login serupa dengan halaman registras
          -i, menampilkan formulir terpusat " +                          
      909 -      "dengan dua opsi autentikasi yang dibedakan secara visua
          -l melalui pembatas antar bagian."                             
      737 +    "Halaman login (/login) bertujuan mengautentikasi pengguna
          + yang sudah memiliki akun. " +                                
      738 +    "Komponen utama halaman ini meliputi: (1) kolom masukan em
          +ail, (2) kolom masukan kata sandi, " +                        
      739 +    "(3) tombol Masuk, (4) tombol Login dengan Google (GoogleS
          +ignInButton component yang memulai " +                        
      740 +    "alur OAuth 2.0 melalui GET /auth/google), dan (5) tautan 
          +menuju halaman registrasi. " +                                
      741 +    "Rancangan antarmuka menampilkan dua opsi autentikasi yang
          + dipisahkan secara visual dengan " +                          
      742 +    "pembatas teks 'atau'. Halaman ini menggunakan layout publ
          +ik dan dilindungi oleh middleware guest " +                   
      743 +    "sehingga pengguna yang sudah login akan diarahkan ke /das
          +hboard."                                                      
      744    ),
      745    gap(),
      746  
      913 -  p(                                                          
      914 -    "[Gambar 4.10 Rancangan Halaman Login — sisipkan wireframe
          - di sini]",                                                   
      915 -    { italics: true, color: "888888" }                        
      916 -  ),                                                          
      917 -  gap(),                                                      
      747 +  placeholder("[Gambar 4.10 Rancangan Halaman Login — sisipkan
          + wireframe di sini]"),                                        
      748  
      749    h3("4.5.3 Halaman Workspace"),
      750    p(
      921 -    "Halaman Workspace bertujuan menampilkan seluruh Workspace
          - milik pengguna dan menyediakan " +                           
      922 -      "akses cepat ke masing-masing Workspace. Komponen utama 
          -halaman ini meliputi: (1) daftar " +                          
      923 -      "kartu Workspace yang menampilkan nama dan jumlah tugas,
          - (2) tombol Buat Workspace Baru, " +                          
      924 -      "(3) opsi edit dan hapus pada setiap kartu Workspace, da
          -n (4) sidebar navigasi. Rancangan " +                         
      925 -      "antarmuka menampilkan Workspace dalam format grid kartu
          - dengan sidebar di sisi kiri untuk " +                        
      926 -      "navigasi antar bagian aplikasi. Sidebar dapat dilipat u
          -ntuk memperluas area konten."                                 
      751 +    "Halaman Workspace (/boards) bertujuan menampilkan seluruh
          + Board milik pengguna dan menyediakan " +                     
      752 +    "pengelolaan Board. Komponen utama halaman ini meliputi: (
          +1) AppSidebar yang dapat dilipat " +                          
      753 +    "(collapsible) di sisi kiri berisi navigasi ke dashboard, 
          +boards, analytics, activities, dan " +                        
      754 +    "profile, (2) header dengan tombol New board, (3) kolom pe
          +ncarian Board berdasarkan nama, " +                           
      755 +    "(4) informasi jumlah Board yang ditampilkan, (5) BoardGri
          +d berisi daftar BoardCard dengan " +                          
      756 +    "nama Board dan aksi edit/hapus, serta (6) modal CreateBoa
          +rdModal, EditBoardModal, dan " +                              
      757 +    "DeleteBoardDialog. Board diurutkan berdasarkan waktu pemb
          +aruan terbaru. Halaman ini " +                                
      758 +    "dilindungi middleware auth dan menggunakan layout dashboa
          +rd."                                                          
      759    ),
      760    gap(),
      761  
      930 -  p(                                                          
      931 -    "[Gambar 4.11 Rancangan Halaman Workspace — sisipkan wiref
          -rame di sini]",                                               
      932 -    { italics: true, color: "888888" }                        
      933 -  ),                                                          
      934 -  gap(),                                                      
      762 +  placeholder("[Gambar 4.11 Rancangan Halaman Workspace — sisi
          +pkan wireframe di sini]"),                                    
      763  
      764    h3("4.5.4 Halaman Kanban Board"),
      765    p(
      938 -    "Halaman Kanban Board merupakan antarmuka utama aplikasi y
          -ang bertujuan menampilkan seluruh " +                         
      939 -      "tugas pada Workspace aktif beserta statusnya secara vis
          -ual. Komponen utama halaman ini " +                           
      940 -      "meliputi: (1) tiga kolom status (To Do, Doing, Done) ya
          -ng tersusun horizontal, (2) kartu " +                         
      941 -      "tugas yang berisi judul, prioritas, dan tenggat waktu, 
          -(3) tombol tambah tugas pada setiap " +                       
      942 -      "kolom, dan (4) indikator jumlah tugas per kolom. Rancan
          -gan antarmuka menampilkan kolom-kolom " +                     
      943 -      "secara berdampingan dengan ruang yang cukup untuk memua
          -t kartu tugas. Kartu tugas dapat " +                          
      944 -      "diseret antar kolom menggunakan mekanisme drag and drop
          -."                                                            
      766 +    "Halaman Kanban Board (/boards/:id) merupakan antarmuka ut
          +ama aplikasi yang menampilkan " +                             
      767 +    "seluruh tugas pada Board aktif secara visual. Komponen ut
          +ama halaman ini meliputi: " +                                 
      768 +    "(1) header Board dengan nama Board, jumlah kolom dan tuga
          +s, serta menu aksi (rename, delete), " +                      
      769 +    "(2) kolom-kolom status yang tersusun horizontal dan dapat
          + di-scroll secara horizontal, " +                             
      770 +    "masing-masing ditampilkan sebagai ColumnCard yang memuat 
          +TaskCard-TaskCard, " +                                        
      771 +    "(3) kartu tugas (TaskCard) berisi judul, badge prioritas,
          + dan tenggat waktu, " +                                       
      772 +    "(4) tombol tambah tugas pada setiap kolom, (5) tombol New
          + column di akhir daftar kolom " +                             
      773 +    "untuk menambah kolom baru, dan (6) ColumnFormModal untuk 
          +create/edit kolom, DeleteColumnDialog " +                     
      774 +    "untuk konfirmasi hapus kolom, serta TaskModal untuk creat
          +e/edit/delete tugas. " +                                      
      775 +    "Drag and drop menggunakan vue-draggable-plus: kolom dapat
          + di-reorder menggunakan drag handle " +                       
      776 +    "khusus, sedangkan tugas dapat dipindahkan antar kolom mau
          +pun diurutkan dalam kolom yang sama."                         
      777    ),
      778    gap(),
      779  
      948 -  p(                                                          
      949 -    "[Gambar 4.12 Rancangan Halaman Kanban Board — sisipkan wi
          -reframe di sini]",                                            
      950 -    { italics: true, color: "888888" }                        
      951 -  ),                                                          
      952 -  gap(),                                                      
      780 +  placeholder("[Gambar 4.12 Rancangan Halaman Kanban Board — s
          +isipkan wireframe di sini]"),                                 
      781  
      782    h3("4.5.5 Form Manajemen Tugas"),
      783    p(
      956 -    "Form manajemen tugas bertujuan menyediakan antarmuka untu
          -k membuat dan mengubah detail tugas. " +                      
      957 -      "Komponen utama form ini meliputi: (1) kolom masukan jud
          -ul tugas, (2) area teks deskripsi, " +                        
      958 -      "(3) pemilih prioritas (Low, Medium, High) dalam bentuk 
          -pilihan tombol, (4) pemilih tanggal " +                       
      959 -      "tenggat waktu, dan (5) tombol Simpan serta Batal. Ranca
          -ngan antarmuka menampilkan form " +                           
      960 -      "dalam bentuk modal (overlay) yang muncul di atas halama
          -n Kanban Board tanpa meninggalkan " +                         
      961 -      "konteks halaman saat ini. Setiap kolom masukan disertai
          - label yang jelas dan pesan validasi " +                      
      962 -      "ditampilkan secara langsung di bawah kolom yang tidak m
          -emenuhi syarat."                                              
      784 +    "Form manajemen tugas ditampilkan melalui TaskModal (modal
          + overlay di atas halaman Kanban Board). " +                   
      785 +    "Modal ini digunakan untuk dua tujuan: membuat tugas baru 
          +dan mengedit tugas yang sudah ada. " +                        
      786 +    "Komponen utama form ini meliputi: (1) header modal berisi
          + nama kolom target sebagai konteks, " +                       
      787 +    "(2) kolom masukan judul tugas (wajib, max 200 karakter), 
          +(3) area teks deskripsi (opsional, " +                        
      788 +    "max 2000 karakter), (4) pemilih prioritas (Low, Medium, H
          +igh) dalam bentuk AppSelect, " +                              
      789 +    "(5) pemilih tenggat waktu (opsional) berupa date-time inp
          +ut, (6) tombol Simpan dan Batal, " +                          
      790 +    "serta (7) tombol Hapus tugas (hanya muncul pada mode edit
          +). Validasi masukan ditampilkan " +                           
      791 +    "langsung di bawah kolom yang tidak memenuhi syarat. Pada 
          +mode edit, nilai awal formulir " +                            
      792 +    "diisi dari data tugas yang sedang dibuka."               
      793    ),
      794    gap(),
      795  
      966 -  p(                                                          
      967 -    "[Gambar 4.13 Rancangan Form Manajemen Tugas — sisipkan wi
          -reframe di sini]",                                            
      968 -    { italics: true, color: "888888" }                        
      969 -  ),                                                          
      970 -  gap(),                                                      
      796 +  placeholder("[Gambar 4.13 Rancangan Form Manajemen Tugas — s
          +isipkan wireframe di sini]"),                                 
      797  ];
      798  
      799  // ─── Build Document ────────────────────────────────────────
           ───────────────────
      800  
      801  const doc = new Document({
      976 -  creator: "Sistem Laporan Proyek Penelitian",                
      977 -  title: "BAB IV Analisis dan Perancangan Sistem",            
      978 -  description:                                                
      979 -    "Draft BAB IV Laporan Proyek Penelitian — Rancang Bangun A
          -plikasi Tracking Tugas Perkuliahan Berbasis Web Menggunakan Vi
          -sualisasi Kanban Board",                                      
      802 +  creator: "Laporan Proyek Penelitian",                       
      803 +  title: "BAB IV Analisis dan Perancangan Sistem — TaskFlow", 
      804    styles: {
      805      default: {
      806        document: {
      807          run: { font: FONT, size: FONT_SIZE },
      984 -        paragraph: {                                          
      985 -          spacing: { line: 480, lineRule: "auto" },           
      986 -        },                                                    
      808 +        paragraph: { spacing: { line: 480, lineRule: "auto" } 
          +},                                                            
      809        },
      810        heading1: {
      989 -        run: { font: FONT, size: FONT_SIZE_HEADING1, bold: tru
          -e, color: "000000" },                                         
      811 +        run: { font: FONT, size: FONT_SIZE_H1, bold: true, col
          +or: "000000" },                                               
      812          paragraph: { alignment: AlignmentType.CENTER },
      813        },
      814        heading2: {
      993 -        run: { font: FONT, size: FONT_SIZE_HEADING2, bold: tru
          -e, color: "000000" },                                         
      815 +        run: { font: FONT, size: FONT_SIZE_H2, bold: true, col
          +or: "000000" },                                               
      816 +        paragraph: { alignment: AlignmentType.LEFT },         
      817        },
      818        heading3: {
      996 -        run: { font: FONT, size: FONT_SIZE, bold: true, color:
          - "000000" },                                                  
      819 +        run: { font: FONT, size: FONT_SIZE_H3, bold: true, col
          +or: "000000" },                                               
      820 +        paragraph: { alignment: AlignmentType.LEFT },         
      821        },
      822      },
      823    },
     ...
       838    ],
       839  });
       840  
      1017 -// ─── Write .docx ──────────────────────────────────────────
           -───────────────────                                          
      1018 -                                                             
       841  const OUTPUT_DIR = "/home/arief/Projects/kanban_task_tracking
            _app/.docs";
       842  const docxPath = `${OUTPUT_DIR}/BAB_IV_Analisis_dan_Perancang
            an_Sistem.docx`;
       843  

● Write(/tmp/claude-1000/-home-arief-Projects-kanban-task-tracking-app/ae5c07b0-
       1ce8-47bd-a7f1-f7e3ec3f531c/scratchpad/docgen/generate-pdf.mjs)
  ⎿  Added 330 lines, removed 337 lines
       6  
       7  const doc = new PDFDocument({
       8    size: "A4",
       9 -  margins: { top: 72, bottom: 72, left: 108, right: 72 }, // le
         -ft ~1.5in, others ~1in                                         
       9 +  margins: { top: 72, bottom: 72, left: 108, right: 72 },      
      10    info: {
      11 -    Title: "BAB IV Analisis dan Perancangan Sistem",           
      11 +    Title: "BAB IV Analisis dan Perancangan Sistem — TaskFlow",
      12      Author: "Laporan Proyek Penelitian",
      13    },
      14  });
     ...
       16  const stream = createWriteStream(OUTPUT);
       17  doc.pipe(stream);
       18  
       19 -// ─── Fonts & Sizes ─────────────────────────────────────────
          -──────────────────                                            
       20 -const FONT_REGULAR = "Times-Roman";                           
       21 -const FONT_BOLD = "Times-Bold";                               
       22 -const FONT_ITALIC = "Times-Italic";                           
       23 -const SIZE_BODY = 12;                                         
       24 -const SIZE_H1 = 14;                                           
       25 -const SIZE_H2 = 13;                                           
       26 -const SIZE_H3 = 12;                                           
       27 -const LINE_GAP = 8;                                           
       28 -const PARA_GAP = 14;                                          
       29 -const PAGE_WIDTH = doc.page.width - doc.page.margins.left - do
          -c.page.margins.right;                                         
       19 +const FONT_R = "Times-Roman";                                 
       20 +const FONT_B = "Times-Bold";                                  
       21 +const FONT_I = "Times-Italic";                                
       22 +const SZ = 12;                                                
       23 +const SZ_H1 = 14;                                             
       24 +const SZ_H2 = 13;                                             
       25 +const LINE = 8;                                               
       26 +const PAGE_W = doc.page.width - doc.page.margins.left - doc.pa
          +ge.margins.right;                                             
       27  
       28  // ─── Helpers ───────────────────────────────────────────────
           ──────────────────
       29  
       30  function h1(text) {
       34 -  doc                                                         
       35 -    .font(FONT_BOLD)                                          
       36 -    .fontSize(SIZE_H1)                                        
       37 -    .text(text, { align: "center", lineGap: LINE_GAP });      
       38 -  doc.moveDown(0.5);                                          
       31 +  doc.font(FONT_B).fontSize(SZ_H1).text(text, { align: "center
          +", lineGap: LINE });                                          
       32 +  doc.moveDown(0.4);                                          
       33  }
       40 -                                                              
       34  function h2(text) {
       35    doc.moveDown(0.8);
       43 -  doc.font(FONT_BOLD).fontSize(SIZE_H2).text(text, { lineGap: 
          -LINE_GAP });                                                  
       36 +  doc.font(FONT_B).fontSize(SZ_H2).text(text, { lineGap: LINE 
          +});                                                           
       37    doc.moveDown(0.3);
       38  }
       46 -                                                              
       39  function h3(text) {
       40    doc.moveDown(0.6);
       49 -  doc.font(FONT_BOLD).fontSize(SIZE_H3).text(text, { lineGap: 
          -LINE_GAP });                                                  
       41 +  doc.font(FONT_B).fontSize(SZ).text(text, { lineGap: LINE });
       42    doc.moveDown(0.3);
       43  }
       52 -                                                              
       53 -function para(text, opts = {}) {                              
       54 -  doc                                                         
       55 -    .font(opts.italic ? FONT_ITALIC : FONT_REGULAR)           
       56 -    .fontSize(SIZE_BODY)                                      
       57 -    .fillColor(opts.color || "black")                         
       58 -    .text(text, {                                             
       59 -      align: opts.align || "justify",                         
       60 -      indent: opts.noIndent ? 0 : 28,                         
       61 -      lineGap: LINE_GAP,                                      
       62 -    });                                                       
       44 +function para(text, italic = false) {                         
       45 +  doc.font(italic ? FONT_I : FONT_R).fontSize(SZ).fillColor("b
          +lack")                                                        
       46 +    .text(text, { align: "justify", indent: 28, lineGap: LINE 
          +});                                                           
       47    doc.moveDown(0.4);
       64 -  doc.fillColor("black");                                     
       48  }
       66 -                                                              
       49  function caption(text) {
       50    doc.moveDown(0.3);
       69 -  doc                                                         
       70 -    .font(FONT_BOLD)                                          
       71 -    .fontSize(SIZE_BODY)                                      
       72 -    .text(text, { align: "center", lineGap: LINE_GAP });      
       51 +  doc.font(FONT_B).fontSize(SZ).text(text, { align: "center", 
          +lineGap: LINE });                                             
       52    doc.moveDown(0.3);
       53  }
       75 -                                                              
       54  function placeholder(text) {
       77 -  doc.moveDown(0.3);                                          
       78 -  doc                                                         
       79 -    .font(FONT_ITALIC)                                        
       80 -    .fontSize(SIZE_BODY)                                      
       81 -    .fillColor("#888888")                                     
       82 -    .text(text, { align: "center", lineGap: LINE_GAP });      
       55 +  doc.moveDown(0.2);                                          
       56 +  doc.font(FONT_I).fontSize(SZ).fillColor("#888888").text(text
          +, { align: "center" });                                       
       57    doc.fillColor("black").moveDown(0.5);
       58  }
       59  
       86 -// ─── Table builder ─────────────────────────────────────────
          -──────────────────                                            
       60 +// ─── Table builder ─────────────────────────────────────────
          +───────────────────                                           
       61  
       88 -function drawTable(headers, rows, colWidths) {                
       89 -  const totalWidth = PAGE_WIDTH;                              
       90 -  const widths = colWidths                                    
       91 -    ? colWidths.map((w) => (w / 100) * totalWidth)            
       92 -    : headers.map(() => totalWidth / headers.length);         
       62 +function drawTable(headers, rows, colPct) {                   
       63 +  const widths = colPct.map((p) => (p / 100) * PAGE_W);       
       64 +  const PAD = 5;                                              
       65 +  const FS = 10;                                              
       66  
       94 -  const ROW_PAD = 5;                                          
       95 -  const FONT_SIZE = 10;                                       
       67 +  function drawRow(cells, isHeader) {                         
       68 +    const font = isHeader ? FONT_B : FONT_R;                  
       69 +    const fill = isHeader ? "#DDDDDD" : "white";              
       70  
       97 -  function drawRow(cells, isHeader = false) {                 
       98 -    const x0 = doc.page.margins.left;                         
       99 -    const font = isHeader ? FONT_BOLD : FONT_REGULAR;         
      100 -    const fillColor = isHeader ? "#DDDDDD" : "white";         
      101 -                                                              
      102 -    // Calculate max height for this row                      
      103 -    let maxHeight = 0;                                        
      104 -    cells.forEach((text, i) => {                              
       71 +    let maxH = 0;                                             
       72 +    cells.forEach((t, i) => {                                 
       73        const h =
      106 -        doc                                                   
      107 -          .font(font)                                         
      108 -          .fontSize(FONT_SIZE)                                
      109 -          .heightOfString(String(text), { width: widths[i] - R
          -OW_PAD * 2 }) +                                               
      110 -        ROW_PAD * 2;                                          
      111 -      if (h > maxHeight) maxHeight = h;                       
       74 +        doc.font(font).fontSize(FS).heightOfString(String(t), 
          +{ width: widths[i] - PAD * 2 }) +                             
       75 +        PAD * 2;                                              
       76 +      if (h > maxH) maxH = h;                                 
       77      });
       78  
      114 -    // Check if we need a new page                            
      115 -    if (doc.y + maxHeight > doc.page.height - doc.page.margins
          -.bottom) {                                                    
      116 -      doc.addPage();                                          
      117 -    }                                                         
       79 +    if (doc.y + maxH > doc.page.height - doc.page.margins.bott
          +om) doc.addPage();                                            
       80  
       81      const y0 = doc.y;
       82 +    let x = doc.page.margins.left;                            
       83  
      121 -    // Draw cells                                             
      122 -    let x = x0;                                               
      123 -    cells.forEach((text, i) => {                              
      124 -      doc.rect(x, y0, widths[i], maxHeight).fill(fillColor).st
          -roke();                                                       
      125 -      doc                                                     
      126 -        .font(font)                                           
      127 -        .fontSize(FONT_SIZE)                                  
      128 -        .fillColor("black")                                   
      129 -        .text(String(text), x + ROW_PAD, y0 + ROW_PAD, {      
      130 -          width: widths[i] - ROW_PAD * 2,                     
      131 -          lineGap: 3,                                         
      132 -        });                                                   
       84 +    cells.forEach((t, i) => {                                 
       85 +      doc.rect(x, y0, widths[i], maxH).fill(fill).stroke();   
       86 +      doc.font(font).fontSize(FS).fillColor("black")          
       87 +        .text(String(t), x + PAD, y0 + PAD, { width: widths[i]
          + - PAD * 2, lineGap: 3 });                                    
       88        x += widths[i];
       89      });
      135 -                                                              
      136 -    doc.y = y0 + maxHeight;                                   
       90 +    doc.y = y0 + maxH;                                        
       91    }
       92  
       93    drawRow(headers, true);
      140 -  rows.forEach((row) => drawRow(row));                        
       94 +  rows.forEach((r) => drawRow(r, false));                     
       95    doc.moveDown(0.5);
       96  }
       97  
     ...
       99  // CONTENT
      100  // ═══════════════════════════════════════════════════════════
           ════════════════════
      101  
      148 -// ── Cover ──────────────────────────────────────────────────
          -───────────────────                                           
      102  h1("BAB IV");
      103  h1("ANALISIS DAN PERANCANGAN SISTEM");
      151 -doc.moveDown(1);                                              
      104 +doc.moveDown(0.8);                                            
      105  
      153 -// ── 4.1 ────────────────────────────────────────────────────
          -───────────────────                                           
      106 +// ── 4.1 ────────────────────────────────────────────────────
          +──────────────────                                            
      107  h2("4.1 Analisis Sistem");
      108  para(
      156 -  "Sistem yang dikembangkan dalam penelitian ini adalah aplika
          -si tracking tugas perkuliahan berbasis web " +                
      157 -    "yang memanfaatkan visualisasi Kanban Board. Aplikasi ini 
          -dirancang untuk membantu mahasiswa dalam " +                  
      158 -    "memantau dan mengelola tugas perkuliahan secara mandiri m
          -elalui representasi visual yang jelas dan " +                 
      159 -    "terstruktur. Pengguna dapat mengelompokkan tugas berdasar
          -kan mata kuliah atau kebutuhan tertentu " +                   
      160 -    "melalui fitur Workspace, kemudian memantau status setiap 
          -tugas melalui kolom To Do, Doing, dan Done " +                
      161 -    "pada Kanban Board."                                      
      109 +  "Sistem yang dikembangkan dalam penelitian ini adalah aplika
          +si tracking tugas perkuliahan berbasis web dengan nama TaskFlo
          +w. " +                                                        
      110 +  "Aplikasi ini dirancang untuk membantu mahasiswa dalam meman
          +tau dan mengelola tugas perkuliahan secara mandiri melalui " +
      111 +  "representasi visual Kanban Board. Pengguna dapat mengelompo
          +kkan tugas berdasarkan mata kuliah atau kebutuhan tertentu " +
      112 +  "melalui fitur Board (Workspace), lalu memantau status setia
          +p tugas melalui kolom-kolom status pada Kanban Board. " +     
      113 +  "Aplikasi dibangun dengan arsitektur client-server, di mana 
          +backend NestJS menyediakan REST API dan frontend Nuxt 4 " +   
      114 +  "mengonsumsinya melalui komunikasi HTTP terautentikasi."    
      115  );
      116  para(
      164 -  "Permasalahan utama yang melatarbelakangi pengembangan siste
          -m ini adalah kesulitan yang dihadapi oleh " +                 
      165 -    "mahasiswa aktif bekerja atau magang dalam memantau status
          - pengerjaan tugas perkuliahan. Kondisi tersebut " +           
      166 -    "disebabkan oleh padatnya jadwal di luar kelas sehingga me
          -nimbulkan kecenderungan menunda pekerjaan " +                 
      167 -    "(prokrastinasi) akibat tidak adanya alat bantu yang secar
          -a visual menampilkan daftar tugas yang telah, " +             
      168 -    "sedang, maupun belum dikerjakan. Ketiadaan sistem trackin
          -g yang sesuai dengan konteks akademik mahasiswa " +           
      169 -    "memperparah kondisi tersebut, karena alat manajemen tugas
          - yang ada pada umumnya bersifat umum dan tidak " +            
      170 -    "dirancang khusus untuk kebutuhan perkuliahan."           
      117 +  "Permasalahan utama yang melatarbelakangi pengembangan siste
          +m ini adalah kesulitan yang dihadapi oleh mahasiswa aktif " + 
      118 +  "bekerja atau magang dalam memantau status pengerjaan tugas 
          +perkuliahan. Kondisi tersebut disebabkan oleh padatnya jadwal 
          +" +                                                           
      119 +  "di luar kelas sehingga menimbulkan kecenderungan menunda pe
          +kerjaan (prokrastinasi) akibat tidak adanya alat bantu yang " 
          ++                                                             
      120 +  "secara visual menampilkan daftar tugas yang telah, sedang, 
          +maupun belum dikerjakan."                                     
      121  );
      122  para(
      173 -  "Tujuan utama sistem ini adalah menyediakan antarmuka Kanban
          - Board yang mudah digunakan, memungkinkan " +                 
      174 -    "mahasiswa untuk mencatat tugas perkuliahan, mengategorika
          -nnya ke dalam Workspace sesuai mata kuliah, " +               
      175 -    "serta memindahkan status tugas secara intuitif melalui me
          -kanisme drag and drop. Dengan demikian, " +                   
      176 -    "mahasiswa dapat setiap saat melihat gambaran menyeluruh m
          -engenai beban tugas yang perlu diselesaikan " +               
      177 -    "tanpa bergantung pada ingatan atau catatan manual yang re
          -ntan terlewat."                                               
      123 +  "Tujuan utama sistem ini adalah menyediakan antarmuka Kanban
          + Board yang mudah digunakan, memungkinkan mahasiswa untuk " + 
      124 +  "mencatat tugas perkuliahan ke dalam Board yang dikelompokka
          +n sesuai mata kuliah, memantau progres melalui perpindahan " +
      125 +  "status tugas antar kolom, serta memperoleh gambaran analiti
          +k mengenai pola penyelesaian tugas."                          
      126  );
      127  
      180 -// ── 4.2 ────────────────────────────────────────────────────
          -───────────────────                                           
      128 +// ── 4.2 ────────────────────────────────────────────────────
          +──────────────────                                            
      129  h2("4.2 Analisis Kebutuhan Sistem");
      182 -                                                              
      130  h3("4.2.1 Kebutuhan Fungsional");
      131  para(
      185 -  "Kebutuhan fungsional mendefinisikan seluruh layanan, perila
          -ku, dan kemampuan yang wajib disediakan " +                   
      186 -    "oleh sistem kepada pengguna. Berdasarkan analisis permasa
          -lahan dan tujuan sistem, kebutuhan fungsional " +             
      187 -    "yang ditetapkan adalah sebagai berikut."                 
      132 +  "Kebutuhan fungsional mendefinisikan seluruh layanan, perila
          +ku, dan kemampuan yang wajib disediakan oleh sistem kepada " +
      133 +  "pengguna. Berdasarkan analisis source code yang dikembangka
          +n, kebutuhan fungsional sistem TaskFlow adalah sebagai berikut
          +."                                                            
      134  );
      135  caption("Tabel 4.1 Kebutuhan Fungsional Sistem");
      136  drawTable(
      137    ["Kode", "Fitur", "Deskripsi"],
      138    [
      193 -    ["F01", "Registrasi Akun", "Pengguna dapat membuat akun ba
          -ru untuk menggunakan aplikasi dengan mengisi data email dan ka
          -ta sandi."],                                                  
      194 -    ["F02", "Login", "Pengguna dapat masuk ke dalam sistem men
          -ggunakan email dan kata sandi yang telah terdaftar."],        
      195 -    ["F03", "Manajemen Workspace", "Pengguna dapat membuat, me
          -ngubah, dan menghapus Workspace sebagai wadah pengelompokan tu
          -gas berdasarkan mata kuliah atau kebutuhan tertentu."],       
      196 -    ["F04", "Manajemen Tugas", "Pengguna dapat membuat, membac
          -a, memperbarui, dan menghapus tugas (CRUD) pada Workspace yang
          - dipilih."],                                                  
      197 -    ["F05", "Kanban Board", "Sistem menampilkan tugas dalam be
          -ntuk Kanban Board dengan tiga kolom status: To Do, Doing, dan 
          -Done."],                                                      
      198 -    ["F06", "Perpindahan Status Tugas", "Pengguna dapat memind
          -ahkan tugas dari satu kolom status ke kolom status lainnya mel
          -alui mekanisme drag and drop."],                              
      199 -    ["F07", "Monitoring Status Tugas", "Pengguna dapat melihat
          - status setiap tugas berdasarkan posisi kartu tugas pada kolom
          - Kanban Board."],                                             
      139 +    ["F01", "Registrasi Akun",                                
      140 +      "Pengguna dapat membuat akun baru menggunakan email dan 
          +kata sandi. Sistem mengenkripsi kata sandi menggunakan bcrypt 
          +sebelum disimpan."],                                          
      141 +    ["F02", "Login",                                          
      142 +      "Pengguna dapat masuk menggunakan email/kata sandi atau 
          +akun Google (OAuth 2.0). Sistem menerbitkan access token (JWT,
          + 15 menit) dan refresh token (7 hari) sebagai cookie HTTP-only
          +."],                                                          
      143 +    ["F03", "Logout",                                         
      144 +      "Pengguna dapat mengakhiri sesi aktif. Sistem mencabut r
          +efresh token dari basis data dan menghapus cookie."],         
      145 +    ["F04", "Manajemen Board",                                
      146 +      "Pengguna dapat membuat, mengubah nama, menghapus, dan m
          +encari Board. Saat Board dibuat, sistem otomatis membuat tiga 
          +kolom default: Todo, Doing, Done."],                          
      147 +    ["F05", "Manajemen Kolom",                                
      148 +      "Pengguna dapat menambah, mengubah, menghapus, dan mengu
          +rutkan ulang kolom pada Board melalui drag and drop."],       
      149 +    ["F06", "Manajemen Tugas",                                
      150 +      "Pengguna dapat membuat, melihat, memperbarui, dan mengh
          +apus tugas (CRUD). Sistem menerapkan eskalasi prioritas otomat
          +is pada tugas yang mendekati tenggat waktu."],                
      151 +    ["F07", "Kanban Board",                                   
      152 +      "Sistem menampilkan tugas dalam kolom-kolom status yang 
          +dapat dikustomisasi jumlah dan urutannya."],                  
      153 +    ["F08", "Perpindahan Status Tugas",                       
      154 +      "Pengguna dapat memindahkan tugas ke kolom lain (TASK_MO
          +VED) atau mengurutkan ulang dalam kolom yang sama (TASK_REORDE
          +RED) melalui drag and drop."],                                
      155 +    ["F09", "Monitoring Status Tugas",                        
      156 +      "Pengguna dapat melihat status tugas berdasarkan posisi 
          +kartu pada kolom Kanban Board."],                             
      157 +    ["F10", "Dashboard Analitik",                             
      158 +      "Sistem menyediakan statistik ringkasan, grafik tren pen
          +yelesaian harian, dan distribusi tugas berdasarkan prioritas, 
          +dapat difilter per Board dan rentang waktu."],                
      159 +    ["F11", "Riwayat Aktivitas",                              
      160 +      "Sistem mencatat seluruh aksi tugas (created, updated, m
          +oved, reordered, deleted). Pengguna dapat melihat timeline, he
          +atmap 8 minggu, streak, dan distribusi aksi."],               
      161 +    ["F12", "Manajemen Profil",                               
      162 +      "Pengguna dapat memperbarui nama tampilan dan mengubah k
          +ata sandi. Akun Google OAuth tidak dapat mengubah kata sandi."
          +],                                                            
      163    ],
      201 -  [10, 22, 68]                                                
      164 +  [9, 20, 71]                                                 
      165  );
      166  
      167  h3("4.2.2 Kebutuhan Non-Fungsional");
      168  para(
      206 -  "Kebutuhan non-fungsional mendefinisikan batasan dan kriteri
          -a kualitas yang harus dipenuhi oleh sistem " +                
      207 -    "di luar fungsi spesifiknya. Kebutuhan non-fungsional sist
          -em yang dikembangkan meliputi aspek-aspek berikut."           
      169 +  "Kebutuhan non-fungsional mendefinisikan batasan dan kriteri
          +a kualitas yang harus dipenuhi oleh sistem di luar fungsi spes
          +ifiknya."                                                     
      170  );
      171  caption("Tabel 4.2 Kebutuhan Non-Fungsional Sistem");
      172  drawTable(
      173    ["No", "Aspek", "Deskripsi"],
      174    [
      213 -    ["1", "Keamanan", "Sistem menggunakan mekanisme autentikas
          -i berbasis JWT dengan refresh token rotation. Token disimpan d
          -alam cookie HTTP-only untuk mencegah akses dari sisi klien."],
      214 -    ["2", "Kegunaan (Usability)", "Antarmuka dirancang dengan 
          -pendekatan visual Kanban Board yang intuitif sehingga pengguna
          - dapat mengoperasikan sistem tanpa pelatihan khusus."],       
      215 -    ["3", "Keandalan (Reliability)", "Sistem harus dapat berja
          -lan secara konsisten dan menghasilkan respons yang tepat terha
          -dap seluruh operasi pengguna tanpa kegagalan tak terduga pada 
          -kondisi normal."],                                            
      216 -    ["4", "Pemeliharaan (Maintainability)", "Kode dikembangkan
          - menggunakan arsitektur berlapis pada backend (NestJS) dan pem
          -isahan concerns pada frontend (Nuxt.js) untuk memudahkan pemel
          -iharaan."],                                                   
      217 -    ["5", "Kompatibilitas", "Aplikasi berbasis web dan dapat d
          -iakses melalui peramban modern (Chrome, Firefox, Edge) tanpa m
          -emerlukan pemasangan perangkat lunak tambahan."],             
      218 -    ["6", "Kinerja (Performance)", "Sistem mampu memberikan re
          -spons API dalam waktu yang wajar untuk operasi CRUD standar pa
          -da kondisi penggunaan normal oleh satu pengguna."],           
      175 +    ["1", "Keamanan",                                         
      176 +      "Seluruh endpoint API dilindungi JwtAuthGuard. Token dis
          +impan dalam cookie HTTP-only. Refresh token rotation diterapka
          +n pada setiap penggunaan."],                                  
      177 +    ["2", "Usability",                                        
      178 +      "Antarmuka responsif berbasis Tailwind CSS mendukung mod
          +e terang/gelap. Drag and drop intuitif melalui vue-draggable-p
          +lus."],                                                       
      179 +    ["3", "Reliability",                                      
      180 +      "Operasi multi-perubahan (buat tugas, pindah tugas, urut
          +kan ulang) menggunakan transaksi Prisma ($transaction) untuk k
          +onsistensi data."],                                           
      181 +    ["4", "Maintainability",                                  
      182 +      "Backend menggunakan arsitektur berlapis NestJS (module 
          +→ controller → service) dengan tujuh modul terpisah yang berta
          +nggung jawab pada domain masing-masing."],                    
      183 +    ["5", "Kompatibilitas",                                   
      184 +      "Aplikasi web dapat diakses melalui peramban modern tanp
          +a instalasi tambahan."],                                      
      185 +    ["6", "Performance",                                      
      186 +      "Optimistic UI update pada drag and drop memperbarui tam
          +pilan langsung tanpa menunggu server. Refetch otomatis dilakuk
          +an jika server mengembalikan error."],                        
      187    ],
      220 -  [8, 25, 67]                                                 
      188 +  [8, 22, 70]                                                 
      189  );
      190  
      223 -// ── 4.3 ────────────────────────────────────────────────────
          -───────────────────                                           
      191 +// ── 4.3 ────────────────────────────────────────────────────
          +──────────────────                                            
      192  h2("4.3 Perancangan Sistem");
      225 -                                                              
      193  h3("4.3.1 Use Case Diagram");
      194  para(
      228 -  "Use case diagram menggambarkan interaksi antara aktor dan s
          -istem secara fungsional. Pada sistem ini " +                  
      229 -    "terdapat satu aktor, yaitu Pengguna (mahasiswa yang telah
          - memiliki akun terdaftar). Berikut adalah " +                 
      230 -    "deskripsi aktor dan use case yang terdapat dalam sistem."
      195 +  "Use case diagram menggambarkan interaksi antara aktor dan s
          +istem. Pada sistem TaskFlow terdapat satu aktor utama, " +    
      196 +  "yaitu Pengguna (mahasiswa yang telah terdaftar dan terauten
          +tikasi)."                                                     
      197  );
      198  caption("Tabel 4.3 Deskripsi Aktor");
      199  drawTable(
      200    ["Aktor", "Deskripsi"],
      235 -  [["Pengguna", "Mahasiswa yang menggunakan aplikasi untuk men
          -gelola dan memantau tugas perkuliahan. Aktor ini melakukan sel
          -uruh interaksi terhadap sistem, mulai dari registrasi hingga p
          -engelolaan tugas pada Kanban Board."]],                       
      201 +  [["Pengguna", "Mahasiswa yang menggunakan aplikasi TaskFlow 
          +untuk mengelola dan memantau tugas perkuliahan. Melakukan selu
          +ruh interaksi dari registrasi hingga pemantauan analitik."]], 
      202    [20, 80]
      203  );
      238 -                                                              
      204  caption("Tabel 4.4 Deskripsi Use Case");
      205  drawTable(
      206    ["Kode UC", "Nama Use Case", "Deskripsi", "Prasyarat"],
      207    [
      243 -    ["UC-01", "Registrasi", "Pengguna membuat akun baru dengan
          - mengisi email dan kata sandi.", "Belum memiliki akun"],      
      244 -    ["UC-02", "Login", "Pengguna masuk ke sistem menggunakan e
          -mail dan kata sandi.", "Memiliki akun terdaftar"],            
      245 -    ["UC-03", "Logout", "Pengguna mengakhiri sesi aktif dan ke
          -luar dari sistem.", "Sudah login"],                           
      246 -    ["UC-04", "Membuat Workspace", "Pengguna membuat Workspace
          - baru untuk mengelompokkan tugas.", "Sudah login"],           
      247 -    ["UC-05", "Mengubah Workspace", "Pengguna mengubah nama Wo
          -rkspace yang sudah ada.", "Sudah login, memiliki Workspace"], 
      248 -    ["UC-06", "Menghapus Workspace", "Pengguna menghapus Works
          -pace beserta seluruh tugas di dalamnya.", "Sudah login, memili
          -ki Workspace"],                                               
      249 -    ["UC-07", "Membuat Tugas", "Pengguna menambahkan tugas bar
          -u pada Workspace yang dipilih.", "Sudah login, berada pada Wor
          -kspace"],                                                     
      250 -    ["UC-08", "Melihat Tugas", "Pengguna melihat detail tugas 
          -pada Kanban Board.", "Sudah login, memiliki tugas"],          
      251 -    ["UC-09", "Mengubah Tugas", "Pengguna memperbarui informas
          -i tugas (judul, deskripsi, prioritas, tenggat waktu).", "Sudah
          - login, memiliki tugas"],                                     
      252 -    ["UC-10", "Menghapus Tugas", "Pengguna menghapus tugas dar
          -i Workspace.", "Sudah login, memiliki tugas"],                
      253 -    ["UC-11", "Memindahkan Status Tugas", "Pengguna memindahka
          -n tugas antar kolom status melalui drag and drop.", "Sudah log
          -in, memiliki tugas"],                                         
      254 -    ["UC-12", "Memantau Status Tugas", "Pengguna melihat kesel
          -uruhan status tugas melalui tampilan Kanban Board.", "Sudah lo
          -gin, berada pada Workspace"],                                 
      208 +    ["UC-01", "Registrasi", "Membuat akun baru dengan email, n
          +ama, dan kata sandi.", "Belum memiliki akun"],                
      209 +    ["UC-02", "Login Email", "Masuk dengan email dan kata sand
          +i.", "Memiliki akun lokal"],                                  
      210 +    ["UC-03", "Login Google", "Masuk melalui Google OAuth 2.0.
          +", "Memiliki akun Google"],                                   
      211 +    ["UC-04", "Refresh Token", "Memperbarui access token mengg
          +unakan refresh token.", "Refresh token valid"],               
      212 +    ["UC-05", "Logout", "Mengakhiri sesi dan menghapus cookie.
          +", "Sudah login"],                                            
      213 +    ["UC-06", "Membuat Board", "Membuat Board baru; sistem oto
          +matis buat 3 kolom default.", "Sudah login"],                 
      214 +    ["UC-07", "Melihat Daftar Board", "Melihat semua Board, da
          +pat dicari berdasarkan nama.", "Sudah login"],                
      215 +    ["UC-08", "Membuka Board", "Membuka Board dan melihat Kanb
          +an Board.", "Sudah login, memiliki Board"],                   
      216 +    ["UC-09", "Mengubah Nama Board", "Mengubah nama Board akti
          +f.", "Sudah login, memiliki Board"],                          
      217 +    ["UC-10", "Menghapus Board", "Menghapus Board + cascade de
          +lete semua kolom dan tugas.", "Sudah login, memiliki Board"], 
      218 +    ["UC-11", "Menambah Kolom", "Menambah kolom baru dengan na
          +ma dan tipe status.", "Sudah login, berada pada Board"],      
      219 +    ["UC-12", "Mengubah Kolom", "Mengubah nama dan tipe kolom.
          +", "Sudah login, memiliki kolom"],                            
      220 +    ["UC-13", "Menghapus Kolom", "Menghapus kolom + cascade de
          +lete tugasnya.", "Sudah login, memiliki kolom"],              
      221 +    ["UC-14", "Mengurutkan Ulang Kolom", "Mengubah urutan kolo
          +m via drag and drop.", "Sudah login, ≥2 kolom"],              
      222 +    ["UC-15", "Membuat Tugas", "Membuat tugas (title, descript
          +ion, priority, dueDate) pada kolom.", "Sudah login, berada pad
          +a Board"],                                                    
      223 +    ["UC-16", "Melihat Detail Tugas", "Membuka modal detail tu
          +gas.", "Sudah login, memiliki tugas"],                        
      224 +    ["UC-17", "Mengubah Tugas", "Memperbarui tugas; sistem hit
          +ung ulang prioritas efektif.", "Sudah login, memiliki tugas"],
      225 +    ["UC-18", "Menghapus Tugas", "Menghapus tugas dari Board."
          +, "Sudah login, memiliki tugas"],                             
      226 +    ["UC-19", "Memindahkan Tugas Antar Kolom", "Drag and drop 
          +ke kolom berbeda (POST /tasks/:id/move).", "Sudah login, memil
          +iki tugas"],                                                  
      227 +    ["UC-20", "Mengurutkan Ulang Tugas", "Drag and drop dalam 
          +kolom sama (POST /tasks/:id/reorder).", "Sudah login, memiliki
          + tugas"],                                                     
      228 +    ["UC-21", "Memantau Status Tugas", "Melihat status tugas d
          +ari posisi kartu pada kolom.", "Sudah login, berada pada Board
          +"],                                                           
      229 +    ["UC-22", "Melihat Dashboard", "Melihat statistik ringkasa
          +n, tren, dan distribusi prioritas.", "Sudah login"],          
      230 +    ["UC-23", "Melihat Analitik", "Analitik detail, dapat difi
          +lter per Board dan rentang waktu.", "Sudah login"],           
      231 +    ["UC-24", "Melihat Riwayat Aktivitas", "Timeline aktivitas
          +, heatmap 8 minggu, streak, distribusi aksi.", "Sudah login"],
      232 +    ["UC-25", "Memperbarui Profil", "Mengubah nama tampilan.",
          + "Sudah login"],                                              
      233 +    ["UC-26", "Mengubah Kata Sandi", "Mengubah kata sandi akun
          + lokal.", "Sudah login (akun lokal)"],                        
      234    ],
      256 -  [13, 22, 40, 25]                                            
      235 +  [13, 25, 38, 24]                                            
      236  );
      237  placeholder("[Gambar 4.1 Use Case Diagram — sisipkan diagram d
           i sini]");
      238  
      239  h3("4.3.2 Activity Diagram Registrasi");
      240  para(
      262 -  "Activity diagram registrasi menggambarkan alur aktivitas ya
          -ng terjadi ketika pengguna melakukan " +                      
      263 -    "pendaftaran akun baru pada sistem. Alur dimulai ketika pe
          -ngguna mengakses halaman registrasi dan " +                   
      264 -    "mengisi formulir dengan data yang diperlukan."           
      241 +  "Activity diagram registrasi menggambarkan alur aktivitas pe
          +ndaftaran akun baru pada aplikasi TaskFlow " +                
      242 +  "melalui endpoint POST /auth/register."                     
      243  );
      244  caption("Tabel 4.5 Alur Aktivitas Registrasi");
      245  drawTable(
      246    ["Langkah", "Pengguna", "Sistem"],
      247    [
      270 -    ["1", "Membuka halaman registrasi", "-"],                 
      271 -    ["2", "Mengisi formulir (email, nama, kata sandi)", "-"], 
      248 +    ["1", "Membuka halaman /register", "-"],                  
      249 +    ["2", "Mengisi formulir (nama, email, kata sandi)", "-"], 
      250      ["3", "Menekan tombol Daftar", "-"],
      273 -    ["4", "-", "Memvalidasi kelengkapan dan format data"],    
      274 -    ["4a", "Menerima pesan kesalahan validasi", "Menampilkan p
          -esan kesalahan jika data tidak valid"],                       
      275 -    ["5", "-", "Memeriksa keunikan email pada basis data"],   
      276 -    ["5a", "Menerima pesan email sudah terdaftar", "Mengembali
          -kan error jika email sudah terdaftar"],                       
      277 -    ["6", "-", "Mengenkripsi kata sandi menggunakan bcrypt"], 
      278 -    ["7", "-", "Menyimpan data pengguna ke basis data"],      
      279 -    ["8", "Diarahkan ke halaman dashboard", "Menerbitkan acces
          -s token dan refresh token"],                                  
      251 +    ["4", "-", "Memvalidasi data (class-validator: IsString, I
          +sEmail, Length)"],                                            
      252 +    ["4a", "Menerima pesan kesalahan", "Mengembalikan HTTP 400
          + Bad Request jika tidak valid"],                              
      253 +    ["5", "-", "Memeriksa keunikan email pada tabel users"],  
      254 +    ["5a", "Menerima pesan email sudah digunakan", "HTTP 400 j
          +ika email sudah terdaftar"],                                  
      255 +    ["6", "-", "Mengenkripsi kata sandi dengan bcrypt (SALT_RO
          +UND dari env)"],                                              
      256 +    ["7", "-", "Menyimpan pengguna ke tabel users (provider='l
          +ocal')"],                                                     
      257 +    ["8", "-", "Menerbitkan access token (JWT, 15 menit) dan r
          +efresh token (7 hari)"],                                      
      258 +    ["9", "-", "Menyimpan refresh token ke tabel refresh_token
          +s (dengan IP dan user-agent)"],                               
      259 +    ["10", "-", "Mengatur cookie HTTP-only: access_token dan r
          +efresh_token"],                                               
      260 +    ["11", "Diarahkan ke /dashboard", "Mengembalikan HTTP 201 
          +dengan data pengguna dan token"],                             
      261    ],
      262    [12, 44, 44]
      263  );
     ...
      265  
      266  h3("4.3.3 Activity Diagram Login");
      267  para(
      287 -  "Activity diagram login menggambarkan alur aktivitas ketika 
          -pengguna yang telah memiliki akun terdaftar " +               
      288 -    "melakukan proses masuk ke dalam sistem. Sistem mendukung 
          -dua mekanisme login, yaitu menggunakan " +                    
      289 -    "email dan kata sandi, serta melalui akun Google (OAuth 2.
          -0)."                                                          
      268 +  "Activity diagram login menggambarkan alur masuk ke sistem m
          +enggunakan email dan kata sandi " +                           
      269 +  "melalui endpoint POST /auth/login."                        
      270  );
      271  caption("Tabel 4.6 Alur Aktivitas Login");
      272  drawTable(
      273    ["Langkah", "Pengguna", "Sistem"],
      274    [
      295 -    ["1", "Membuka halaman login", "-"],                      
      275 +    ["1", "Membuka halaman /login", "-"],                     
      276      ["2", "Mengisi email dan kata sandi", "-"],
      277      ["3", "Menekan tombol Masuk", "-"],
      298 -    ["4", "-", "Memvalidasi format email dan keberadaan akun"]
          -,                                                             
      299 -    ["4a", "Menerima pesan kredensial tidak valid", "Mengembal
          -ikan error jika akun tidak ditemukan"],                       
      300 -    ["5", "-", "Memverifikasi kata sandi dengan hash bcrypt"],
      301 -    ["5a", "Menerima pesan kata sandi salah", "Mengembalikan e
          -rror jika kata sandi tidak cocok"],                           
      302 -    ["6", "-", "Menerbitkan access token (JWT) dan refresh tok
          -en"],                                                         
      303 -    ["7", "-", "Menyimpan refresh token ke basis data dan meng
          -atur cookie HTTP-only"],                                      
      304 -    ["8", "Diarahkan ke halaman dashboard", "-"],             
      278 +    ["4", "-", "Memvalidasi format data masukan"],            
      279 +    ["4a", "Menerima pesan validasi gagal", "HTTP 400 jika for
          +mat tidak valid"],                                            
      280 +    ["5", "-", "Mencari pengguna berdasarkan email di tabel us
          +ers"],                                                        
      281 +    ["5a", "Menerima pesan akun tidak ditemukan", "HTTP 401 Un
          +authorized"],                                                 
      282 +    ["6", "-", "Memverifikasi kata sandi dengan bcrypt.compare
          +()"],                                                         
      283 +    ["6a", "Menerima pesan kata sandi salah", "HTTP 401 Unauth
          +orized"],                                                     
      284 +    ["6b", "-", "Menolak login jika provider='google' (akun OA
          +uth)"],                                                       
      285 +    ["7", "-", "Menerbitkan access token dan refresh token bar
          +u"],                                                          
      286 +    ["8", "-", "Menyimpan refresh token ke tabel refresh_token
          +s"],                                                          
      287 +    ["9", "-", "Mengatur cookie HTTP-only access_token dan ref
          +resh_token"],                                                 
      288 +    ["10", "Diarahkan ke /dashboard", "Mengembalikan HTTP 200 
          +dengan accessToken dan refreshToken"],                        
      289    ],
      290    [12, 44, 44]
      291  );
     ...
      293  
      294  h3("4.3.4 Activity Diagram Kelola Workspace");
      295  para(
      312 -  "Activity diagram kelola Workspace menggambarkan alur aktivi
          -tas pembuatan, perubahan, dan penghapusan " +                 
      313 -    "Workspace. Workspace merupakan wadah pribadi pengguna unt
          -uk mengelompokkan tugas berdasarkan mata " +                  
      314 -    "kuliah, proyek, atau kebutuhan tertentu. Seluruh operasi 
          -Workspace hanya dapat dilakukan oleh " +                      
      315 -    "pengguna yang telah terautentikasi."                     
      296 +  "Activity diagram kelola Workspace (Board) menggambarkan alu
          +r pembuatan, perubahan nama, dan penghapusan Board. " +       
      297 +  "Semua endpoint Board dilindungi JwtAuthGuard dan memvalidas
          +i kepemilikan Board sebelum setiap operasi."                  
      298  );
      317 -caption("Tabel 4.7 Alur Aktivitas Pembuatan Workspace");      
      299 +caption("Tabel 4.7 Alur Aktivitas Pembuatan Board");          
      300  drawTable(
      301    ["Langkah", "Pengguna", "Sistem"],
      302    [
      321 -    ["1", "Menekan tombol Buat Workspace", "-"],              
      322 -    ["2", "Mengisi nama Workspace", "-"],                     
      303 +    ["1", "Menekan tombol New board", "-"],                   
      304 +    ["2", "Mengisi nama Board pada modal (max 100 karakter)", 
          +"-"],                                                         
      305      ["3", "Menekan tombol Simpan", "-"],
      324 -    ["4", "-", "Memvalidasi data masukan"],                   
      325 -    ["5", "-", "Menyimpan Workspace baru ke basis data beserta
          - tiga kolom default (To Do, Doing, Done)"],                   
      326 -    ["6", "Workspace baru tampil pada daftar Workspace", "-"],
      306 +    ["4", "-", "Memvalidasi nama Board (IsString, Length 1–100
          +)"],                                                          
      307 +    ["5", "-", "Menyimpan Board ke tabel boards beserta 3 kolo
          +m default: Todo (TODO, pos 0), Doing (IN_PROGRESS, pos 1), Don
          +e (DONE, pos 2) — dalam satu transaksi"],                     
      308 +    ["6", "Browser diarahkan ke /boards/:id", "Mengembalikan B
          +oard dengan kolom-kolom default"],                            
      309    ],
      310    [12, 44, 44]
      311  );
      330 -caption("Tabel 4.8 Alur Aktivitas Perubahan Workspace");      
      312 +caption("Tabel 4.8 Alur Aktivitas Perubahan Nama Board");     
      313  drawTable(
      314    ["Langkah", "Pengguna", "Sistem"],
      315    [
      334 -    ["1", "Memilih Workspace yang akan diubah", "-"],         
      335 -    ["2", "Menekan opsi Edit Workspace", "-"],                
      336 -    ["3", "Mengubah nama Workspace", "-"],                    
      337 -    ["4", "Menekan tombol Simpan", "-"],                      
      338 -    ["5", "-", "Memvalidasi kepemilikan Workspace oleh penggun
          -a"],                                                          
      339 -    ["6", "-", "Memperbarui data Workspace pada basis data"], 
      340 -    ["7", "Nama Workspace diperbarui pada tampilan", "-"],    
      316 +    ["1", "Menu aksi Board → Rename board", "-"],             
      317 +    ["2", "Mengubah nama pada modal", "-"],                   
      318 +    ["3", "Menekan Save changes", "-"],                       
      319 +    ["4", "-", "Memvalidasi kepemilikan Board (assertOwnership
          +)"],                                                          
      320 +    ["4a", "Menerima HTTP 403", "Forbidden jika bukan pemilik"
          +],                                                            
      321 +    ["5", "-", "Memperbarui nama Board di tabel boards"],     
      322 +    ["6", "Nama diperbarui di tampilan", "Mengembalikan data B
          +oard terbaru"],                                               
      323    ],
      324    [12, 44, 44]
      325  );
      344 -caption("Tabel 4.9 Alur Aktivitas Penghapusan Workspace");    
      326 +caption("Tabel 4.9 Alur Aktivitas Penghapusan Board");        
      327  drawTable(
      328    ["Langkah", "Pengguna", "Sistem"],
      329    [
      348 -    ["1", "Memilih Workspace yang akan dihapus", "-"],        
      349 -    ["2", "Menekan opsi Hapus Workspace", "-"],               
      350 -    ["3", "Mengonfirmasi penghapusan", "-"],                  
      351 -    ["4", "-", "Memvalidasi kepemilikan Workspace oleh penggun
          -a"],                                                          
      352 -    ["5", "-", "Menghapus Workspace beserta seluruh tugas di d
          -alamnya (cascade delete)"],                                   
      353 -    ["6", "Workspace hilang dari daftar Workspace", "-"],     
      330 +    ["1", "Menu aksi Board → Delete board", "-"],             
      331 +    ["2", "Mengonfirmasi pada dialog", "-"],                  
      332 +    ["3", "-", "Memvalidasi kepemilikan Board"],              
      333 +    ["4", "-", "Menghapus Board; cascade delete otomatis hapus
          + seluruh columns, tasks, activities"],                        
      334 +    ["5", "Browser diarahkan ke /boards", "Mengembalikan { id,
          + deleted: true }"],                                           
      335    ],
      336    [12, 44, 44]
      337  );
     ...
      339  
      340  h3("4.3.5 Activity Diagram Kelola Tugas");
      341  para(
      361 -  "Activity diagram kelola tugas menggambarkan alur CRUD (Crea
          -te, Read, Update, Delete) yang dapat " +                      
      362 -    "dilakukan pengguna terhadap tugas pada Workspace yang dip
          -ilih. Setiap tugas memiliki atribut judul, " +                
      363 -    "deskripsi, prioritas (Low, Medium, High), dan tenggat wak
          -tu (opsional)."                                               
      342 +  "Activity diagram kelola tugas menggambarkan alur CRUD tugas
          +. Tugas baru ditempatkan di posisi terakhir kolom (position = 
          +count). " +                                                   
      343 +  "Sistem menerapkan eskalasi prioritas: jika tenggat waktu de
          +kat, priority efektif dinaikkan otomatis di atas basePriority.
          + " +                                                          
      344 +  "Setiap operasi dicatat ke tabel activities."               
      345  );
      346  caption("Tabel 4.10 Alur Aktivitas CRUD Tugas");
      347  drawTable(
      367 -  ["Operasi", "Langkah Pengguna", "Respons Sistem"],          
      348 +  ["Operasi", "Endpoint", "Langkah Pengguna", "Respons Sistem"
          +],                                                            
      349    [
      369 -    ["Create", "Membuka form tambah tugas → mengisi judul, des
          -kripsi, prioritas, tenggat waktu → menekan Simpan", "Memvalida
          -si data → menyimpan tugas ke basis data → tugas muncul pada ko
          -lom To Do di Kanban Board"],                                  
      370 -    ["Read", "Menekan kartu tugas pada Kanban Board", "Menampi
          -lkan detail tugas (judul, deskripsi, prioritas, tenggat waktu,
          - status)"],                                                   
      371 -    ["Update", "Membuka detail tugas → mengubah informasi yang
          - diperlukan → menekan Simpan", "Memvalidasi kepemilikan dan da
          -ta → memperbarui tugas pada basis data → tampilan diperbarui"]
          -,                                                             
      372 -    ["Delete", "Membuka detail tugas → menekan tombol Hapus → 
          -mengonfirmasi penghapusan", "Memvalidasi kepemilikan → menghap
          -us tugas dari basis data → kartu tugas hilang dari Kanban Boar
          -d"],                                                          
      350 +    ["Create", "POST /tasks", "Buka form tambah → isi title, d
          +escription, priority, dueDate → Simpan", "Validasi → hitung po
          +sisi → terapkan eskalasi prioritas → simpan → log TASK_CREATED
          + → tugas muncul di kolom"],                                   
      351 +    ["Read", "GET /tasks/:id", "Klik kartu tugas di Board", "V
          +alidasi kepemilikan → tampilkan detail di TaskModal"],        
      352 +    ["Update", "PATCH /tasks/:id", "Buka modal → ubah data → S
          +impan", "Validasi kepemilikan → hitung ulang priority efektif 
          +(jika priority/dueDate berubah) → update → log TASK_UPDATED"],
      353 +    ["Delete", "DELETE /tasks/:id", "Buka modal → klik Hapus →
          + konfirmasi", "Validasi kepemilikan → hapus tugas → geser posi
          +si tugas di bawahnya (position-1) dalam transaksi → log TASK_D
          +ELETED"],                                                     
      354    ],
      374 -  [15, 42, 43]                                                
      355 +  [12, 17, 36, 35]                                            
      356  );
      357  placeholder("[Gambar 4.5 Activity Diagram Kelola Tugas — sisip
           kan diagram di sini]");
      358  
      359  h3("4.3.6 Activity Diagram Perubahan Status Tugas");
      360  para(
      380 -  "Activity diagram perubahan status tugas menggambarkan prose
          -s perpindahan tugas antar kolom pada " +                      
      381 -    "Kanban Board. Perpindahan dilakukan melalui mekanisme dra
          -g and drop, di mana pengguna menyeret " +                     
      382 -    "kartu tugas dari kolom asal ke kolom tujuan. Sistem mendu
          -kung perpindahan ke seluruh arah, " +                         
      383 -    "yaitu dari To Do ke Doing, Doing ke Done, maupun sebalikn
          -ya."                                                          
      361 +  "Sistem membedakan dua jenis operasi drag and drop: (1) Move
          + — memindahkan tugas ke kolom berbeda, dan " +                
      362 +  "(2) Reorder — mengurutkan ulang tugas dalam kolom yang sama
          +. Frontend menerapkan optimistic UI; " +                      
      363 +  "jika server error, sistem melakukan refetch otomatis."     
      364  );
      385 -caption("Tabel 4.11 Alur Aktivitas Perubahan Status Tugas");  
      365 +caption("Tabel 4.11 Alur Aktivitas Perpindahan Tugas Antar Kol
          +om (Move)");                                                  
      366  drawTable(
      387 -  ["Langkah", "Pengguna", "Sistem"],                          
      367 +  ["Langkah", "Pengguna / Frontend", "Sistem (Backend)"],     
      368    [
      389 -    ["1", "Menyeret kartu tugas dari kolom asal", "-"],       
      390 -    ["2", "Melepaskan kartu tugas pada kolom tujuan", "-"],   
      391 -    ["3", "-", "Mendeteksi kolom tujuan dan posisi baru kartu 
          -tugas"],                                                      
      392 -    ["4", "-", "Memvalidasi kepemilikan tugas dan Workspace ol
          -eh pengguna"],                                                
      393 -    ["5", "-", "Memperbarui kolom (columnId) dan posisi tugas 
          -pada basis data"],                                            
      394 -    ["6", "-", "Mencatat aktivitas perpindahan (TASK_MOVED) pa
          -da tabel activities"],                                        
      395 -    ["7", "Kartu tugas tampil pada kolom tujuan dengan status 
          -yang diperbarui", "-"],                                       
      369 +    ["1", "Seret kartu tugas ke kolom tujuan yang berbeda", "-
          +"],                                                           
      370 +    ["2", "Lepaskan kartu pada kolom tujuan", "-"],           
      371 +    ["3", "Frontend perbarui tampilan secara optimistic", "-"]
          +,                                                             
      372 +    ["4", "Frontend panggil POST /tasks/:id/move { targetColum
          +nId, position }", "-"],                                       
      373 +    ["5", "-", "Validasi kepemilikan tugas dan kolom tujuan"],
      374 +    ["5a", "-", "HTTP 400 jika kolom tujuan di Board berbeda"]
          +,                                                             
      375 +    ["6", "-", "Transaksi: geser posisi di kolom asal → geser 
          +di kolom tujuan → update columnId & position"],               
      376 +    ["7", "-", "Log TASK_MOVED: { fromColumnId, toColumnId, fr
          +omPosition, toPosition }"],                                   
      377 +    ["8", "Tampilan sesuai posisi baru", "Mengembalikan data t
          +ugas terbaru"],                                               
      378 +    ["8a", "Refetch Board jika server error", "-"],           
      379    ],
      380    [12, 44, 44]
      381  );
      382 +caption("Tabel 4.12 Alur Aktivitas Pengurutan Ulang Tugas dala
          +m Kolom (Reorder)");                                          
      383 +drawTable(                                                    
      384 +  ["Langkah", "Pengguna / Frontend", "Sistem (Backend)"],     
      385 +  [                                                           
      386 +    ["1", "Seret kartu ke posisi baru dalam kolom yang sama", 
          +"-"],                                                         
      387 +    ["2", "Lepaskan kartu", "-"],                             
      388 +    ["3", "Frontend perbarui tampilan secara optimistic", "-"]
          +,                                                             
      389 +    ["4", "Frontend panggil POST /tasks/:id/reorder { position
          + }", "-"],                                                    
      390 +    ["5", "-", "Validasi kepemilikan tugas"],                 
      391 +    ["6", "-", "Transaksi: increment/decrement posisi tugas te
          +rpengaruh → update posisi tugas yang dipindah"],              
      392 +    ["7", "-", "Log TASK_REORDERED: { columnId, fromPosition, 
          +toPosition }"],                                               
      393 +  ],                                                          
      394 +  [12, 44, 44]                                                
      395 +);                                                            
      396  placeholder("[Gambar 4.6 Activity Diagram Perubahan Status Tug
           as — sisipkan diagram di sini]");
      397  
      398  h3("4.3.7 Class Diagram");
      399  para(
      403 -  "Class diagram menggambarkan struktur statis sistem melalui 
          -kelas-kelas beserta atribut dan " +                           
      404 -    "hubungan antar kelas. Kelas-kelas berikut diidentifikasi 
          -berdasarkan model data yang didefinisikan " +                 
      405 -    "dalam skema Prisma dan arsitektur layanan backend."      
      400 +  "Class diagram menggambarkan struktur statis sistem berdasar
          +kan model data Prisma dan arsitektur service backend. " +     
      401 +  "Sistem terdiri dari enam model utama yang saling berelasi."
      402  );
      407 -caption("Tabel 4.12 Deskripsi Class Diagram");                
      403 +caption("Tabel 4.13 Deskripsi Class Diagram");                
      404  drawTable(
      405    ["Kelas", "Atribut Utama", "Relasi"],
      406    [
      411 -    ["User", "id: UUID\nemail: String\npassword: String?\nname
          -: String?\nprovider: String\ngoogleId: String?\navatarUrl: Str
          -ing?", "1 User memiliki banyak Board\n1 User memiliki banyak R
          -efreshToken"],                                                
      412 -    ["Board\n(Workspace)", "id: UUID\nname: String\nuserId: UU
          -ID", "Milik 1 User\n1 Board memiliki banyak Column\n1 Board me
          -miliki banyak Activity"],                                     
      413 -    ["Column", "id: UUID\nname: String\nposition: Int\ntype: C
          -olumnType\nboardId: UUID", "Milik 1 Board\n1 Column memiliki b
          -anyak Task"],                                                 
      414 -    ["Task", "id: UUID\ntitle: String\ndescription: String?\np
          -riority: TaskPriority\nposition: Int\ndueDate: DateTime?\ncolu
          -mnId: UUID", "Milik 1 Column\n1 Task memiliki banyak Activity"
          -],                                                            
      415 -    ["RefreshToken", "id: UUID\ntoken: String\nuserId: UUID\ni
          -p: String\ndevice: String\nexpiresAt: DateTime\nrevoked: Boole
          -an", "Milik 1 User"],                                         
      416 -    ["Activity", "id: UUID\naction: ActivityAction\nmetadata: 
          -JSON?\nboardId: UUID\ntaskId: UUID?", "Milik 1 Board\nReferens
          -i opsional ke 1 Task"],                                       
      407 +    ["User", "id: UUID\nemail: String (unique)\npassword: Stri
          +ng?\nname: String?\nprovider: String\ngoogleId: String?\navata
          +rUrl: String?", "1 User → * RefreshToken\n1 User → * Board"], 
      408 +    ["RefreshToken", "id: UUID\ntoken: String (unique)\nuserId
          +: UUID (FK)\nip: String\ndevice: String\nexpiresAt: DateTime\n
          +revoked: Boolean", "* RefreshToken → 1 User"],                
      409 +    ["Board\n(Workspace)", "id: UUID\nname: String\nuserId: UU
          +ID (FK)", "* Board → 1 User\n1 Board → * Column\n1 Board → * A
          +ctivity"],                                                    
      410 +    ["Column", "id: UUID\nname: String\nposition: Int\ntype: C
          +olumnType\nboardId: UUID (FK)", "* Column → 1 Board\n1 Column 
          +→ * Task"],                                                   
      411 +    ["Task", "id: UUID\ntitle: String\ndescription: String?\np
          +riority: TaskPriority\nbasePriority: TaskPriority\nposition: I
          +nt\ndueDate: DateTime?\ncolumnId: UUID (FK)", "* Task → 1 Colu
          +mn\n1 Task → * Activity (opsional)"],                         
      412 +    ["Activity", "id: UUID\naction: ActivityAction\nmetadata: 
          +JSON?\nboardId: UUID (FK)\ntaskId: UUID? (FK, SET NULL)", "* A
          +ctivity → 1 Board\n* Activity → 0..1 Task"],                  
      413    ],
      418 -  [18, 42, 40]                                                
      414 +  [16, 42, 42]                                                
      415  );
      416  placeholder("[Gambar 4.7 Class Diagram — sisipkan diagram di s
           ini]");
      417  
      422 -// ── 4.4 ────────────────────────────────────────────────────
          -───────────────────                                           
      418 +// ── 4.4 ────────────────────────────────────────────────────
          +──────────────────                                            
      419  h2("4.4 Perancangan Basis Data");
      424 -                                                              
      420  h3("4.4.1 Entity Relationship Diagram");
      421  para(
      427 -  "Entity Relationship Diagram (ERD) menggambarkan relasi anta
          -r entitas yang terdapat dalam basis " +                       
      428 -    "data sistem. Sistem menggunakan basis data relasional Pos
          -tgreSQL dengan enam entitas utama."                           
      422 +  "Entity Relationship Diagram (ERD) menggambarkan relasi anta
          +r entitas dalam basis data PostgreSQL. " +                    
      423 +  "Sistem memiliki enam entitas dengan relasi One-to-Many. Sel
          +uruh primary key menggunakan tipe UUID. " +                   
      424 +  "Cascade delete diterapkan pada Board → Column → Task sehing
          +ga penghapusan Board menghapus seluruh data terkait."         
      425  );
      430 -caption("Tabel 4.13 Entitas dan Relasi Basis Data");          
      426 +caption("Tabel 4.14 Relasi Antar Entitas Basis Data");        
      427  drawTable(
      432 -  ["Entitas", "Relasi", "Kardinalitas"],                      
      428 +  ["Entitas Induk", "Entitas Anak", "Kardinalitas", "On Delete
          +"],                                                           
      429    [
      434 -    ["users", "memiliki refresh_tokens", "One-to-Many"],      
      435 -    ["users", "memiliki boards", "One-to-Many"],              
      436 -    ["boards", "memiliki columns", "One-to-Many"],            
      437 -    ["boards", "memiliki activities", "One-to-Many"],         
      438 -    ["columns", "memiliki tasks", "One-to-Many"],             
      439 -    ["tasks", "memiliki activities", "One-to-Many (opsional)"]
          -,                                                             
      430 +    ["users", "refresh_tokens", "One-to-Many", "Cascade"],    
      431 +    ["users", "boards", "One-to-Many", "Cascade"],            
      432 +    ["boards", "columns", "One-to-Many", "Cascade"],          
      433 +    ["boards", "activities", "One-to-Many", "Cascade"],       
      434 +    ["columns", "tasks", "One-to-Many", "Cascade"],           
      435 +    ["tasks", "activities (task_id)", "One-to-Many (opsional)"
          +, "Set Null"],                                                
      436    ],
      441 -  [30, 45, 25]                                                
      437 +  [28, 28, 24, 20]                                            
      438  );
      439  placeholder("[Gambar 4.8 Entity Relationship Diagram — sisipka
           n diagram di sini]");
      440  
      441  h3("4.4.2 Struktur Tabel");
      446 -para(                                                         
      447 -  "Berikut adalah struktur tabel basis data yang digunakan dal
          -am sistem. Setiap tabel beserta " +                           
      448 -    "kolom, tipe data, dan keterangannya didefinisikan sebagai
          - berikut."                                                    
      449 -);                                                            
      442 +para("Berikut adalah struktur lengkap tabel basis data sistem 
          +TaskFlow berdasarkan skema Prisma yang diimplementasikan.");  
      443  
      451 -caption("Tabel 4.14 Struktur Tabel users");                   
      444 +caption("Tabel 4.15 Struktur Tabel users");                   
      445  drawTable(
      446    ["Kolom", "Tipe Data", "Constraint", "Keterangan"],
      447    [
      455 -    ["id", "UUID", "PK", "Identifikasi unik pengguna"],       
      448 +    ["id", "UUID", "PK, DEFAULT uuid()", "Identifikasi unik pe
          +ngguna"],                                                     
      449      ["email", "VARCHAR", "UNIQUE, NOT NULL", "Alamat email pen
           gguna"],
      457 -    ["password", "VARCHAR", "NULLABLE", "Hash kata sandi (null
          - untuk akun OAuth)"],                                         
      450 +    ["password", "VARCHAR", "NULLABLE", "Hash bcrypt (null unt
          +uk akun OAuth)"],                                             
      451      ["name", "VARCHAR", "NULLABLE", "Nama tampilan pengguna"],
      459 -    ["provider", "VARCHAR", "NOT NULL, DEFAULT 'local'", "Peny
          -edia identitas: local atau google"],                          
      460 -    ["google_id", "VARCHAR", "UNIQUE, NULLABLE", "ID akun Goog
          -le"],                                                         
      461 -    ["avatar_url", "VARCHAR", "NULLABLE", "URL foto profil"], 
      462 -    ["created_at", "TIMESTAMP", "NOT NULL", "Waktu pembuatan a
          -kun"],                                                        
      463 -    ["updated_at", "TIMESTAMP", "NOT NULL", "Waktu pembaruan t
          -erakhir"],                                                    
      452 +    ["provider", "VARCHAR", "NOT NULL, DEFAULT 'local'", "'loc
          +al' atau 'google'"],                                          
      453 +    ["google_id", "VARCHAR", "UNIQUE, NULLABLE", "ID akun Goog
          +le OAuth"],                                                   
      454 +    ["avatar_url", "VARCHAR", "NULLABLE", "URL foto profil Goo
          +gle"],                                                        
      455 +    ["created_at", "TIMESTAMP", "NOT NULL, DEFAULT now()", "Wa
          +ktu pembuatan akun"],                                         
      456 +    ["updated_at", "TIMESTAMP", "NOT NULL, @updatedAt", "Waktu
          + pembaruan terakhir"],                                        
      457    ],
      465 -  [22, 18, 28, 32]                                            
      458 +  [22, 18, 30, 30]                                            
      459  );
      460  
      468 -caption("Tabel 4.15 Struktur Tabel refresh_tokens");          
      461 +caption("Tabel 4.16 Struktur Tabel refresh_tokens");          
      462  drawTable(
      463    ["Kolom", "Tipe Data", "Constraint", "Keterangan"],
      464    [
      465      ["id", "UUID", "PK", "Identifikasi unik token"],
      466      ["token", "VARCHAR", "UNIQUE, NOT NULL", "Nilai refresh to
           ken"],
      474 -    ["user_id", "UUID", "FK → users(id)", "Referensi ke penggu
          -na"],                                                         
      475 -    ["ip", "VARCHAR", "NOT NULL", "Alamat IP saat token dibuat
          -"],                                                           
      476 -    ["device", "VARCHAR", "NOT NULL", "Informasi perangkat"], 
      477 -    ["created_at", "TIMESTAMP", "NOT NULL", "Waktu token dibua
          -t"],                                                          
      478 -    ["expires_at", "TIMESTAMP", "NOT NULL", "Waktu kedaluwarsa
          - token"],                                                     
      467 +    ["user_id", "UUID", "FK → users(id), CASCADE", "Pemilik to
          +ken"],                                                        
      468 +    ["ip", "VARCHAR", "NOT NULL", "IP address saat token dibua
          +t"],                                                          
      469 +    ["device", "VARCHAR", "NOT NULL", "User-agent perangkat"],
      470 +    ["created_at", "TIMESTAMP", "NOT NULL", "Waktu dibuat"],  
      471 +    ["expires_at", "TIMESTAMP", "NOT NULL, INDEX", "Waktu keda
          +luwarsa (7 hari)"],                                           
      472      ["revoked", "BOOLEAN", "NOT NULL, DEFAULT false", "Status 
           pencabutan token"],
      473    ],
      481 -  [22, 18, 28, 32]                                            
      474 +  [22, 18, 30, 30]                                            
      475  );
      476  
      484 -caption("Tabel 4.16 Struktur Tabel boards");                  
      477 +caption("Tabel 4.17 Struktur Tabel boards");                  
      478  drawTable(
      479    ["Kolom", "Tipe Data", "Constraint", "Keterangan"],
      480    [
      488 -    ["id", "UUID", "PK", "Identifikasi unik Workspace"],      
      489 -    ["name", "VARCHAR", "NOT NULL", "Nama Workspace"],        
      490 -    ["user_id", "UUID", "FK → users(id), CASCADE", "Pemilik Wo
          -rkspace"],                                                    
      481 +    ["id", "UUID", "PK", "Identifikasi unik Board"],          
      482 +    ["name", "VARCHAR", "NOT NULL, max 100 kar.", "Nama Board"
          +],                                                            
      483 +    ["user_id", "UUID", "FK → users(id), CASCADE, INDEX", "Pem
          +ilik Board"],                                                 
      484      ["created_at", "TIMESTAMP", "NOT NULL", "Waktu pembuatan"]
           ,
      485      ["updated_at", "TIMESTAMP", "NOT NULL", "Waktu pembaruan t
           erakhir"],
      486    ],
      494 -  [22, 18, 28, 32]                                            
      487 +  [22, 18, 30, 30]                                            
      488  );
      489  
      497 -caption("Tabel 4.17 Struktur Tabel columns");                 
      490 +caption("Tabel 4.18 Struktur Tabel columns");                 
      491  drawTable(
      492    ["Kolom", "Tipe Data", "Constraint", "Keterangan"],
      493    [
      494      ["id", "UUID", "PK", "Identifikasi unik kolom"],
      502 -    ["name", "VARCHAR", "NOT NULL", "Nama kolom (To Do, Doing,
          - Done)"],                                                     
      503 -    ["position", "INTEGER", "NOT NULL", "Urutan tampil kolom p
          -ada papan"],                                                  
      504 -    ["type", "ENUM", "NOT NULL, DEFAULT 'TODO'", "Tipe semanti
          -k: TODO, IN_PROGRESS, DONE"],                                 
      505 -    ["board_id", "UUID", "FK → boards(id), CASCADE", "Referens
          -i ke Workspace"],                                             
      495 +    ["name", "VARCHAR", "NOT NULL, max 50 kar.", "Nama kolom"]
          +,                                                             
      496 +    ["position", "INTEGER", "NOT NULL", "Urutan tampil kolom p
          +ada Board"],                                                  
      497 +    ["type", "ENUM(ColumnType)", "NOT NULL, DEFAULT 'TODO'", "
          +TODO, IN_PROGRESS, atau DONE"],                               
      498 +    ["board_id", "UUID", "FK → boards(id), CASCADE, INDEX", "B
          +oard tempat kolom berada"],                                   
      499    ],
      507 -  [22, 18, 28, 32]                                            
      500 +  [22, 18, 30, 30]                                            
      501  );
      502  
      510 -caption("Tabel 4.18 Struktur Tabel tasks");                   
      503 +caption("Tabel 4.19 Struktur Tabel tasks");                   
      504  drawTable(
      505    ["Kolom", "Tipe Data", "Constraint", "Keterangan"],
      506    [
      507      ["id", "UUID", "PK", "Identifikasi unik tugas"],
      515 -    ["title", "VARCHAR", "NOT NULL", "Judul tugas"],          
      516 -    ["description", "TEXT", "NULLABLE", "Deskripsi tugas"],   
      517 -    ["priority", "ENUM", "NOT NULL, DEFAULT 'MEDIUM'", "Priori
          -tas efektif: LOW, MEDIUM, HIGH"],                             
      518 -    ["base_priority", "ENUM", "NOT NULL, DEFAULT 'MEDIUM'", "P
          -rioritas yang ditetapkan pengguna"],                          
      519 -    ["position", "INTEGER", "NOT NULL", "Urutan tampil pada ko
          -lom"],                                                        
      520 -    ["due_date", "TIMESTAMP", "NULLABLE", "Tenggat waktu tugas
          -"],                                                           
      521 -    ["column_id", "UUID", "FK → columns(id), CASCADE", "Kolom 
          -tempat tugas berada"],                                        
      508 +    ["title", "VARCHAR", "NOT NULL, max 200 kar.", "Judul tuga
          +s"],                                                          
      509 +    ["description", "TEXT", "NULLABLE, max 2000 kar.", "Deskri
          +psi tugas"],                                                  
      510 +    ["priority", "ENUM(TaskPriority)", "NOT NULL, DEFAULT 'MED
          +IUM'", "Prioritas efektif (dapat dinaikkan otomatis)"],       
      511 +    ["base_priority", "ENUM(TaskPriority)", "NOT NULL, DEFAULT
          + 'MEDIUM'", "Prioritas yang ditetapkan pengguna"],            
      512 +    ["position", "INTEGER", "NOT NULL", "Urutan tampil dalam k
          +olom"],                                                       
      513 +    ["due_date", "TIMESTAMP", "NULLABLE, INDEX", "Tenggat wakt
          +u tugas"],                                                    
      514 +    ["column_id", "UUID", "FK → columns(id), CASCADE, INDEX", 
          +"Kolom tempat tugas berada (menentukan status)"],             
      515      ["created_at", "TIMESTAMP", "NOT NULL", "Waktu pembuatan"]
           ,
      516      ["updated_at", "TIMESTAMP", "NOT NULL", "Waktu pembaruan t
           erakhir"],
      517    ],
      525 -  [22, 18, 28, 32]                                            
      518 +  [22, 18, 30, 30]                                            
      519  );
      520  
      528 -caption("Tabel 4.19 Struktur Tabel activities");              
      521 +caption("Tabel 4.20 Struktur Tabel activities");              
      522  drawTable(
      523    ["Kolom", "Tipe Data", "Constraint", "Keterangan"],
      524    [
      525      ["id", "UUID", "PK", "Identifikasi unik aktivitas"],
      533 -    ["action", "ENUM", "NOT NULL", "Jenis aksi: TASK_CREATED, 
          -TASK_UPDATED, TASK_MOVED, TASK_DELETED, TASK_REORDERED"],     
      534 -    ["metadata", "JSONB", "NULLABLE", "Data tambahan aksi (mis
          -al: posisi asal dan tujuan saat TASK_MOVED)"],                
      535 -    ["board_id", "UUID", "FK → boards(id), CASCADE", "Workspac
          -e tempat aktivitas terjadi"],                                 
      536 -    ["task_id", "UUID", "FK → tasks(id), SET NULL, NULLABLE", 
          -"Tugas yang terlibat"],                                       
      526 +    ["action", "ENUM(ActivityAction)", "NOT NULL", "TASK_CREAT
          +ED, TASK_UPDATED, TASK_MOVED, TASK_DELETED, TASK_REORDERED"], 
      527 +    ["metadata", "JSONB", "NULLABLE", "Payload fleksibel per j
          +enis aksi. Contoh TASK_MOVED: { fromColumnId, toColumnId, from
          +Position, toPosition }"],                                     
      528 +    ["board_id", "UUID", "FK → boards(id), CASCADE, INDEX", "B
          +oard tempat aktivitas terjadi"],                              
      529 +    ["task_id", "UUID", "FK → tasks(id), SET NULL, NULLABLE, I
          +NDEX", "Tugas terlibat. SET NULL agar riwayat tetap ada setela
          +h tugas dihapus"],                                            
      530      ["created_at", "TIMESTAMP", "NOT NULL", "Waktu aktivitas d
           icatat"],
      531    ],
      539 -  [22, 18, 28, 32]                                            
      532 +  [22, 18, 30, 30]                                            
      533  );
      534  
      542 -// ── 4.5 ────────────────────────────────────────────────────
          -───────────────────                                           
      535 +// ── 4.5 ────────────────────────────────────────────────────
          +──────────────────                                            
      536  h2("4.5 Perancangan Antarmuka");
      537  para(
      545 -  "Perancangan antarmuka mendefinisikan tata letak dan kompone
          -n utama setiap halaman sebelum " +                            
      546 -    "tahap implementasi dilakukan. Rancangan ini berfungsi seb
          -agai acuan visual pengembangan " +                            
      547 -    "antarmuka sistem."                                       
      538 +  "Aplikasi TaskFlow terdiri dari beberapa halaman yang terbag
          +i dalam dua layout: layout publik " +                         
      539 +  "(halaman utama, login, registrasi) dan layout dashboard (da
          +shboard, boards, kanban board, analytics, " +                 
      540 +  "activities, profile). Perancangan antarmuka berikut mendesk
          +ripsikan komponen utama dan tujuan " +                        
      541 +  "dari halaman-halaman inti sistem."                         
      542  );
      543  
      544  h3("4.5.1 Halaman Registrasi");
      545  para(
      552 -  "Halaman registrasi bertujuan menyediakan formulir bagi peng
          -guna baru untuk membuat akun " +                              
      553 -    "pada aplikasi. Komponen utama halaman ini meliputi: (1) k
          -olom masukan nama, (2) kolom masukan " +                      
      554 -    "email, (3) kolom masukan kata sandi, (4) kolom konfirmasi
          - kata sandi, (5) tombol Daftar, " +                           
      555 -    "dan (6) tautan menuju halaman login bagi pengguna yang su
          -dah memiliki akun. Rancangan antarmuka " +                    
      556 -    "halaman registrasi menampilkan formulir yang terpusat pad
          -a layar dengan latar belakang bersih " +                      
      557 -    "untuk meminimalkan gangguan visual. Validasi masukan dita
          -mpilkan secara langsung di bawah " +                          
      558 -    "kolom yang bersangkutan."                                
      546 +  "Halaman registrasi (/register) bertujuan menyediakan formul
          +ir bagi pengguna baru untuk membuat akun. " +                 
      547 +  "Komponen utama: (1) kolom nama tampilan, (2) kolom email, (
          +3) kolom kata sandi, (4) kolom konfirmasi kata sandi, " +     
      548 +  "(5) tombol Daftar, dan (6) tautan ke halaman login. Rancang
          +an menampilkan formulir terpusat menggunakan AuthCard " +     
      549 +  "component dengan validasi langsung di bawah kolom yang bers
          +angkutan. Halaman menggunakan layout publik dan " +           
      550 +  "dilindungi middleware guest (redirect ke /dashboard jika su
          +dah login)."                                                  
      551  );
      552  placeholder("[Gambar 4.9 Rancangan Halaman Registrasi — sisipk
           an wireframe di sini]");
      553  
      554  h3("4.5.2 Halaman Login");
      555  para(
      564 -  "Halaman login bertujuan mengautentikasi pengguna yang sudah
          - memiliki akun agar dapat " +                                 
      565 -    "mengakses sistem. Komponen utama halaman ini meliputi: (1
          -) kolom masukan email, (2) kolom " +                          
      566 -    "masukan kata sandi, (3) tombol Masuk, (4) tombol masuk de
          -ngan Google (Google OAuth), dan " +                           
      567 -    "(5) tautan menuju halaman registrasi bagi pengguna yang b
          -elum memiliki akun. Rancangan " +                             
      568 -    "antarmuka halaman login serupa dengan halaman registrasi,
          - menampilkan formulir terpusat " +                            
      569 -    "dengan dua opsi autentikasi yang dibedakan secara visual 
          -melalui pembatas antar bagian."                               
      556 +  "Halaman login (/login) bertujuan mengautentikasi pengguna y
          +ang sudah memiliki akun. " +                                  
      557 +  "Komponen utama: (1) kolom email, (2) kolom kata sandi, (3) 
          +tombol Masuk, " +                                             
      558 +  "(4) tombol Login dengan Google (GoogleSignInButton yang men
          +garah ke GET /auth/google), " +                               
      559 +  "dan (5) tautan ke halaman registrasi. Dua opsi autentikasi 
          +dipisahkan secara visual dengan pembatas 'atau'. " +          
      560 +  "Halaman menggunakan layout publik dan dilindungi middleware
          + guest."                                                      
      561  );
      562  placeholder("[Gambar 4.10 Rancangan Halaman Login — sisipkan w
           ireframe di sini]");
      563  
      564  h3("4.5.3 Halaman Workspace");
      565  para(
      575 -  "Halaman Workspace bertujuan menampilkan seluruh Workspace m
          -ilik pengguna dan menyediakan " +                             
      576 -    "akses cepat ke masing-masing Workspace. Komponen utama ha
          -laman ini meliputi: (1) daftar " +                            
      577 -    "kartu Workspace yang menampilkan nama dan jumlah tugas, (
          -2) tombol Buat Workspace Baru, " +                            
      578 -    "(3) opsi edit dan hapus pada setiap kartu Workspace, dan 
          -(4) sidebar navigasi. Rancangan " +                           
      579 -    "antarmuka menampilkan Workspace dalam format grid kartu d
          -engan sidebar di sisi kiri untuk " +                          
      580 -    "navigasi antar bagian aplikasi. Sidebar dapat dilipat unt
          -uk memperluas area konten."                                   
      566 +  "Halaman Workspace (/boards) menampilkan seluruh Board milik
          + pengguna. " +                                                
      567 +  "Komponen utama: (1) AppSidebar yang dapat dilipat (collapsi
          +ble) di sisi kiri berisi navigasi ke " +                      
      568 +  "dashboard, boards, analytics, activities, dan profile; (2) 
          +header dengan tombol New board; " +                           
      569 +  "(3) kolom pencarian Board berdasarkan nama; (4) informasi j
          +umlah Board; " +                                              
      570 +  "(5) BoardGrid berisi BoardCard dengan nama Board dan aksi e
          +dit/hapus; serta " +                                          
      571 +  "(6) modal CreateBoardModal, EditBoardModal, dan DeleteBoard
          +Dialog. " +                                                   
      572 +  "Board diurutkan berdasarkan waktu pembaruan terbaru (sorted
          +ByUpdated). " +                                               
      573 +  "Halaman ini dilindungi middleware auth dan menggunakan layo
          +ut dashboard."                                                
      574  );
      575  placeholder("[Gambar 4.11 Rancangan Halaman Workspace — sisipk
           an wireframe di sini]");
      576  
      577  h3("4.5.4 Halaman Kanban Board");
      578  para(
      586 -  "Halaman Kanban Board merupakan antarmuka utama aplikasi yan
          -g bertujuan menampilkan seluruh " +                           
      587 -    "tugas pada Workspace aktif beserta statusnya secara visua
          -l. Komponen utama halaman ini " +                             
      588 -    "meliputi: (1) tiga kolom status (To Do, Doing, Done) yang
          - tersusun horizontal, (2) kartu " +                           
      589 -    "tugas yang berisi judul, prioritas, dan tenggat waktu, (3
          -) tombol tambah tugas pada setiap " +                         
      590 -    "kolom, dan (4) indikator jumlah tugas per kolom. Rancanga
          -n antarmuka menampilkan kolom-kolom " +                       
      591 -    "secara berdampingan dengan ruang yang cukup untuk memuat 
          -kartu tugas. Kartu tugas dapat " +                            
      592 -    "diseret antar kolom menggunakan mekanisme drag and drop."
      579 +  "Halaman Kanban Board (/boards/:id) adalah antarmuka utama a
          +plikasi yang menampilkan tugas " +                            
      580 +  "pada Board aktif secara visual. Komponen utama: (1) header 
          +Board dengan nama, jumlah kolom/tugas, " +                    
      581 +  "dan menu aksi (rename, delete); (2) kolom-kolom status yang
          + tersusun horizontal dan dapat di-scroll, " +                 
      582 +  "ditampilkan sebagai ColumnCard yang memuat TaskCard-TaskCar
          +d; " +                                                        
      583 +  "(3) TaskCard berisi judul, badge prioritas, dan tenggat wak
          +tu; " +                                                       
      584 +  "(4) tombol tambah tugas pada setiap kolom; " +             
      585 +  "(5) tombol New column di akhir daftar untuk menambah kolom 
          +baru; " +                                                     
      586 +  "(6) ColumnFormModal untuk create/edit kolom, DeleteColumnDi
          +alog untuk hapus kolom, " +                                   
      587 +  "dan TaskModal untuk create/edit/delete tugas. " +          
      588 +  "Drag and drop kolom menggunakan drag handle (column-drag-ha
          +ndle) dan panggil POST /columns/:id/reorder. " +              
      589 +  "Drag and drop tugas antar kolom memanggil POST /tasks/:id/m
          +ove; dalam kolom memanggil POST /tasks/:id/reorder."          
      590  );
      591  placeholder("[Gambar 4.12 Rancangan Halaman Kanban Board — sis
           ipkan wireframe di sini]");
      592  
      593  h3("4.5.5 Form Manajemen Tugas");
      594  para(
      598 -  "Form manajemen tugas bertujuan menyediakan antarmuka untuk 
          -membuat dan mengubah detail tugas. " +                        
      599 -    "Komponen utama form ini meliputi: (1) kolom masukan judul
          - tugas, (2) area teks deskripsi, " +                          
      600 -    "(3) pemilih prioritas (Low, Medium, High) dalam bentuk pi
          -lihan tombol, (4) pemilih tanggal " +                         
      601 -    "tenggat waktu, dan (5) tombol Simpan serta Batal. Rancang
          -an antarmuka menampilkan form " +                             
      602 -    "dalam bentuk modal (overlay) yang muncul di atas halaman 
          -Kanban Board tanpa meninggalkan " +                           
      603 -    "konteks halaman saat ini. Setiap kolom masukan disertai l
          -abel yang jelas dan pesan validasi " +                        
      604 -    "ditampilkan secara langsung di bawah kolom yang tidak mem
          -enuhi syarat."                                                
      595 +  "Form manajemen tugas ditampilkan melalui TaskModal (modal o
          +verlay di atas Kanban Board) " +                              
      596 +  "untuk dua tujuan: membuat tugas baru dan mengedit tugas yan
          +g sudah ada. " +                                              
      597 +  "Komponen utama: (1) header modal berisi nama kolom target s
          +ebagai konteks; " +                                           
      598 +  "(2) kolom judul (wajib, max 200 karakter); " +             
      599 +  "(3) area teks deskripsi (opsional, max 2000 karakter); " + 
      600 +  "(4) pemilih prioritas (Low, Medium, High) melalui AppSelect
          +; " +                                                         
      601 +  "(5) pemilih tenggat waktu (opsional) berupa date-time input
          +; " +                                                         
      602 +  "(6) tombol Simpan dan Batal; serta " +                     
      603 +  "(7) tombol Hapus tugas yang hanya muncul pada mode edit. " 
          ++                                                             
      604 +  "Pada mode edit, nilai awal formulir diisi dari data tugas y
          +ang dibuka."                                                  
      605  );
      606  placeholder("[Gambar 4.13 Rancangan Form Manajemen Tugas — sis
           ipkan wireframe di sini]");
      607  
      608 -// ── Finalize ───────────────────────────────────────────────
          -───────────────────                                           
      608 +// ─── Finalize ──────────────────────────────────────────────
          +───────────────────                                           
      609  doc.end();
      610 -                                                              
      611 -stream.on("finish", () => {                                   
      612 -  console.log(`✓ PDF saved → ${OUTPUT}`);                     
      613 -});                                                           
      614 -                                                              
      615 -stream.on("error", (err) => {                                 
      616 -  console.error("PDF error:", err);                           
      617 -  process.exit(1);                                            
      618 -});                                                           
      610 +stream.on("finish", () => console.log(`✓ PDF saved → ${OUTPUT}
          +`));                                                          
      611 +stream.on("error", (e) => { console.error(e); process.exit(1);
          + });                                                          

  Listed 1 directory, ran 1 shell command (ctrl+o to expand)

● Kedua dokumen berhasil diperbarui. Berikut perubahan signifikan yang dilakukan
  berdasarkan pembacaan source code:

  Yang dikoreksi/ditambahkan:

  ┌────────┬─────────────────────────────────────────────────────────────────┐
  │ Bagian │                            Perubahan                            │
  ├────────┼─────────────────────────────────────────────────────────────────┤
  │ 4.1    │ Nama aplikasi diperbarui menjadi TaskFlow, ditambahkan          │
  │        │ arsitektur client-server                                        │
  ├────────┼─────────────────────────────────────────────────────────────────┤
  │        │ F01–F07 dikoreksi, ditambahkan F05 (Manajemen Kolom), F10       │
  │ 4.2.1  │ (Dashboard Analitik), F11 (Riwayat Aktivitas), F12 (Manajemen   │
  │        │ Profil) — semua berdasarkan source code aktual                  │
  ├────────┼─────────────────────────────────────────────────────────────────┤
  │ 4.2.2  │ Non-fungsional diperbarui: $transaction, optimistic UI, refresh │
  │        │  token rotation berdasarkan kode nyata                          │
  ├────────┼─────────────────────────────────────────────────────────────────┤
  │ 4.3.1  │ Use case diperluas dari 12 menjadi 26 use case — mencakup       │
  │        │ kolom, analitik, aktivitas, profil                              │
  ├────────┼─────────────────────────────────────────────────────────────────┤
  │ 4.3.2  │ Detail langkah registrasi diperbarui sesuai auth.controller.ts  │
  │        │ dan auth.service.ts                                             │
  ├────────┼─────────────────────────────────────────────────────────────────┤
  │ 4.3.3  │ Ditambahkan penolakan login untuk akun OAuth berdasarkan kode   │
  │        │ nyata                                                           │
  ├────────┼─────────────────────────────────────────────────────────────────┤
  │ 4.3.4  │ Pembuatan Board kini menyebutkan 3 kolom default otomatis       │
  │        │ (Todo/Doing/Done) sesuai boards.service.ts                      │
  ├────────┼─────────────────────────────────────────────────────────────────┤
  │ 4.3.5  │ Ditambahkan eskalasi prioritas otomatis                         │
  │        │ (priority-escalation.ts) dan detail posisi tugas                │
  ├────────┼─────────────────────────────────────────────────────────────────┤
  │        │ Dipisah menjadi dua tabel: Move (antar kolom, POST              │
  │ 4.3.6  │ /tasks/:id/move) dan Reorder (dalam kolom, POST                 │
  │        │ /tasks/:id/reorder)                                             │
  ├────────┼─────────────────────────────────────────────────────────────────┤
  │ 4.5.3  │ Halaman Workspace diperbarui: sebutkan sidebar collapsible,     │
  │        │ pencarian Board, semua modal                                    │
  ├────────┼─────────────────────────────────────────────────────────────────┤
  │ 4.5.4  │ Halaman Kanban Board diperbarui: sebutkan tombol New column,    │
  │        │ drag handle kolom, vue-draggable-plus                           │
  └────────┴─────────────────────────────────────────────────────────────────┘

✻ Crunched for 8m 39s

❯ apakah kamu tidak bisa untuk mengenerate semua diagram menggunakan uml?       

● Bisa! Saya cek dulu tools yang tersedia untuk render UML.

  Listed 1 directory, ran 3 shell commands (ctrl+o to expand)

● nomnoml bekerja dan bisa generate SVG. Sekarang saya cek apakah bisa install
  mermaid CLI untuk diagram yang lebih lengkap.

  Searched for 2 patterns, listed 3 directories, ran 3 shell commands (ctrl+o to expand)

● Chrome zip sudah didownload tapi belum diekstrak. Saya coba ekstrak dulu.

  Listed 1 directory, ran 4 shell commands (ctrl+o to expand)

● Mermaid CLI bekerja. Sekarang saya cek cara embed SVG ke PDF dan docx.

  Ran 1 shell command (ctrl+o to expand)
● rsvg-convert tersedia. Sekarang saya buat semua diagram UML menggunakan
  Mermaid, lalu embed ke docx dan PDF.

● Write(/tmp/claude-1000/-home-arief-Projects-kanban-task-tracking-app/ae5c07b0-
       1ce8-47bd-a7f1-f7e3ec3f531c/scratchpad/docgen/diagrams.mjs)
  ⎿  Wrote 499 lines to ../../../../tmp/claude-1000/-home-arief-Projects-ka
     nban-task-tracking-app/ae5c07b0-1ce8-47bd-a7f1-f7e3ec3f531c/scratchpad
     /docgen/diagrams.mjs
       1 /**
       2  * Generate all UML diagrams for BAB IV using Mermaid CLI.
       3  * Output: PNG files in the diagrams/ folder.
       4  */
       5 
       7 import { writeFileSync, mkdirSync, existsSync } from "fs";
       8 import { resolve } from "path";
       9 
      10 const MMDC = resolve(import.meta.dirname, "node_modules/.bin/mmd
         c");
     … +526 lines (ctrl+o to expand)

  Ran 1 shell command (ctrl+o to expand)

● Semua gagal. Saya debug dulu untuk lihat error aktualnya.

  Ran 2 shell commands (ctrl+o to expand)

● Theme base tidak valid. Saya fix dan uji setiap diagram satu per satu.

  Ran 3 shell commands (ctrl+o to expand)

● Semua syntax valid. Sekarang saya fix theme dan jalankan semua diagram.

● Update(/tmp/claude-1000/-home-arief-Projects-kanban-task-tracking-app/ae5c07b0
        -1ce8-47bd-a7f1-f7e3ec3f531c/scratchpad/docgen/diagrams.mjs)
  ⎿  Added 1 line, removed 1 line
      482  
      483    try {
      484      execSync(
      485 -      `${MMDC} -i "${mmdFile}" -o "${svgFile}" -p "${PUPPETEER
          -_CFG}" -t base -b white --width 1200`,                        
      485 +      `${MMDC} -i "${mmdFile}" -o "${svgFile}" -p "${PUPPETEER
          +_CFG}" -t neutral -b white --width 1200`,                     
      486        { stdio: "pipe" }
      487      );
      488  

  Ran 1 shell command (ctrl+o to expand)

● 9/9 diagram berhasil. Sekarang saya embed ke dokumen. Saya cek dimensi gambar
  dulu.

  Ran 1 shell command (ctrl+o to expand)

● Semua dimensi tercatat. Sekarang saya update kedua generate script untuk embed
  semua diagram.

● Write(/tmp/claude-1000/-home-arief-Projects-kanban-task-tracking-app/ae5c07b0-
       1ce8-47bd-a7f1-f7e3ec3f531c/scratchpad/docgen/generate.mjs)
  ⎿  Added 324 lines, removed 674 lines
       1  import {
       2 -  Document,                                                    
       3 -  Paragraph,                                                   
       4 -  TextRun,                                                     
       5 -  HeadingLevel,                                                
       6 -  Table,                                                       
       7 -  TableRow,                                                    
       8 -  TableCell,                                                   
       9 -  WidthType,                                                   
      10 -  BorderStyle,                                                 
      11 -  AlignmentType,                                               
      12 -  convertInchesToTwip,                                         
      13 -  Packer,                                                      
      14 -  ShadingType,                                                 
       2 +  Document, Paragraph, TextRun, HeadingLevel, Table, TableRow, 
         +TableCell,                                                     
       3 +  WidthType, BorderStyle, AlignmentType, convertInchesToTwip, P
         +acker,                                                         
       4 +  ShadingType, ImageRun,                                       
       5  } from "docx";
      16 -import { writeFileSync } from "fs";                            
       6 +import { writeFileSync, readFileSync } from "fs";              
       7 +import { resolve } from "path";                                
       8  
       9  const FONT = "Times New Roman";
      10  const FONT_SIZE = 24;
      11  const FONT_SIZE_H1 = 28;
      12  const FONT_SIZE_H2 = 26;
      22 -const FONT_SIZE_H3 = 24;                                       
      13  const BORDER = {
      14    top: { style: BorderStyle.SINGLE, size: 1 },
      15    bottom: { style: BorderStyle.SINGLE, size: 1 },
      16    left: { style: BorderStyle.SINGLE, size: 1 },
      17    right: { style: BorderStyle.SINGLE, size: 1 },
      18  };
      19 +const DIAG = resolve(import.meta.dirname, "diagrams");         
      20  
      21 +// Image dimensions (origW x origH in px at 150dpi)            
      22 +const IMG_META = {                                             
      23 +  uc_diagram:           { w: 656,  h: 2421 },                  
      24 +  activity_registrasi:  { w: 697,  h: 1761 },                  
      25 +  activity_login:       { w: 1168, h: 1707 },                  
      26 +  activity_workspace:   { w: 1520, h: 1082 },                  
      27 +  activity_tugas:       { w: 1960, h: 1634 },                  
      28 +  activity_move:        { w: 800,  h: 1706 },                  
      29 +  activity_reorder:     { w: 523,  h: 1497 },                  
      30 +  class_diagram:        { w: 580,  h: 2088 },                  
      31 +  erd:                  { w: 1047, h: 2259 },                  
      32 +};                                                             
      33 +                                                               
      34  // ─── Helpers ────────────────────────────────────────────────
          ─────────────────
      35  
      36  function h1(text) {
      33 -  return new Paragraph({                                       
      34 -    text,                                                      
      35 -    heading: HeadingLevel.HEADING_1,                           
      36 -    alignment: AlignmentType.CENTER,                           
      37 -    spacing: { before: 400, after: 200 },                      
      38 -  });                                                          
      37 +  return new Paragraph({ text, heading: HeadingLevel.HEADING_1,
         + alignment: AlignmentType.CENTER, spacing: { before: 400, after
         +: 200 } });                                                    
      38  }
      39  function h2(text) {
      41 -  return new Paragraph({                                       
      42 -    text,                                                      
      43 -    heading: HeadingLevel.HEADING_2,                           
      44 -    spacing: { before: 300, after: 160 },                      
      45 -  });                                                          
      40 +  return new Paragraph({ text, heading: HeadingLevel.HEADING_2,
         + spacing: { before: 300, after: 160 } });                      
      41  }
      42  function h3(text) {
      48 -  return new Paragraph({                                       
      49 -    text,                                                      
      50 -    heading: HeadingLevel.HEADING_3,                           
      51 -    spacing: { before: 240, after: 120 },                      
      52 -  });                                                          
      43 +  return new Paragraph({ text, heading: HeadingLevel.HEADING_3,
         + spacing: { before: 240, after: 120 } });                      
      44  }
      45  function p(text, opts = {}) {
      46    return new Paragraph({
     ...
      50      indent: { firstLine: convertInchesToTwip(0.5) },
      51    });
      52  }
      62 -function gap() {                                               
      63 -  return new Paragraph({ text: "", spacing: { after: 100 } }); 
      64 -}                                                              
      53 +function gap() { return new Paragraph({ text: "", spacing: { af
         +ter: 100 } }); }                                               
      54  function caption(text) {
      55    return new Paragraph({
      56      children: [new TextRun({ text, font: FONT, size: FONT_SIZE,
           bold: true })],
     ...
       58      spacing: { before: 200, after: 100 },
       59    });
       60  }
       72 -function placeholder(text) {                                  
       61 +function figCaption(text) {                                   
       62    return new Paragraph({
       74 -    children: [                                               
       75 -      new TextRun({ text, font: FONT, size: FONT_SIZE, italics
          -: true, color: "888888" }),                                   
       76 -    ],                                                        
       63 +    children: [new TextRun({ text, font: FONT, size: FONT_SIZE
          +, italics: true })],                                          
       64      alignment: AlignmentType.CENTER,
       78 -    spacing: { before: 80, after: 200 },                      
       65 +    spacing: { before: 80, after: 240 },                      
       66    });
       67  }
       68  
       82 -function cell(text, { bold = false, shade = false, width } = {
          -}) {                                                          
       69 +function imageBlock(key, figLabel) {                          
       70 +  const meta = IMG_META[key];                                 
       71 +  const MAX_DISPLAY_W = 480; // max display width in screen pi
          +xels (docx at 96dpi)                                          
       72 +  const scale = meta.w > MAX_DISPLAY_W ? MAX_DISPLAY_W / meta.
          +w : 1;                                                        
       73 +  const dispW = Math.round(meta.w * scale);                   
       74 +  const dispH = Math.round(meta.h * scale);                   
       75 +  const data = readFileSync(`${DIAG}/${key}.png`);            
       76 +  return [                                                    
       77 +    new Paragraph({                                           
       78 +      children: [new ImageRun({ data, transformation: { width:
          + dispW, height: dispH }, type: "png" })],                     
       79 +      alignment: AlignmentType.CENTER,                        
       80 +      spacing: { before: 200, after: 80 },                    
       81 +    }),                                                       
       82 +    figCaption(figLabel),                                     
       83 +  ];                                                          
       84 +}                                                             
       85 +                                                              
       86 +function cell(text, { bold = false, shade = false } = {}) {   
       87    return new TableCell({
       84 -    children: [                                               
       85 -      new Paragraph({                                         
       86 -        children: [new TextRun({ text, font: FONT, size: FONT_
          -SIZE - 2, bold })],                                           
       87 -        alignment: AlignmentType.LEFT,                        
       88 -        spacing: { before: 60, after: 60 },                   
       89 -      }),                                                     
       90 -    ],                                                        
       88 +    children: [new Paragraph({                                
       89 +      children: [new TextRun({ text, font: FONT, size: FONT_SI
          +ZE - 2, bold })],                                             
       90 +      alignment: AlignmentType.LEFT,                          
       91 +      spacing: { before: 60, after: 60 },                     
       92 +    })],                                                      
       93      borders: BORDER,
       92 -    shading: shade                                            
       93 -      ? { type: ShadingType.CLEAR, color: "auto", fill: "DDDDD
          -D" }                                                          
       94 -      : undefined,                                            
       95 -    width: width ? { size: width, type: WidthType.PERCENTAGE }
          - : undefined,                                                 
       94 +    shading: shade ? { type: ShadingType.CLEAR, color: "auto",
          + fill: "DDDDDD" } : undefined,                                
       95      margins: { top: 80, bottom: 80, left: 120, right: 120 },
       96    });
       97  }
       98  function headerRow(cols) {
      100 -  return new TableRow({                                       
      101 -    children: cols.map((c) => cell(c, { bold: true, shade: tru
          -e })),                                                        
      102 -    tableHeader: true,                                        
      103 -  });                                                         
       99 +  return new TableRow({ children: cols.map(c => cell(c, { bold
          +: true, shade: true })), tableHeader: true });                
      100  }
      101  function dataRow(cols) {
      106 -  return new TableRow({ children: cols.map((c) => cell(c)) });
      102 +  return new TableRow({ children: cols.map(c => cell(c)) });  
      103  }
      104  
      105  // ─── Content ───────────────────────────────────────────────
           ──────────────────
      106  
      107  const children = [
      108  
      113 -  // ═══════════ BAB IV ═══════════                           
      109    h1("BAB IV"),
      110    h1("ANALISIS DAN PERANCANGAN SISTEM"),
      111    gap(),
      112  
      118 -  // ─── 4.1 ─────────────────────────────────────────────────
          -────────────────                                              
      113 +  // ── 4.1 ──────────────────────────────────────────────────
          +────────────────                                              
      114    h2("4.1 Analisis Sistem"),
      115    gap(),
      121 -  p(                                                          
      122 -    "Sistem yang dikembangkan dalam penelitian ini adalah apli
          -kasi tracking tugas perkuliahan berbasis web " +              
      123 -    "dengan nama TaskFlow. Aplikasi ini dirancang untuk memban
          -tu mahasiswa dalam memantau dan mengelola " +                 
      124 -    "tugas perkuliahan secara mandiri melalui representasi vis
          -ual Kanban Board. Pengguna dapat " +                          
      125 -    "mengelompokkan tugas berdasarkan mata kuliah atau kebutuh
          -an tertentu melalui fitur Board (Workspace), " +              
      126 -    "lalu memantau status setiap tugas melalui kolom-kolom sta
          -tus pada Kanban Board. Aplikasi dibangun " +                  
      127 -    "dengan arsitektur client-server, di mana backend NestJS m
          -enyediakan REST API dan frontend Nuxt 4 " +                   
      128 -    "mengonsumsinya melalui komunikasi HTTP terautentikasi."  
      129 -  ),                                                          
      130 -  p(                                                          
      131 -    "Permasalahan utama yang melatarbelakangi pengembangan sis
          -tem ini adalah kesulitan yang dihadapi oleh " +               
      132 -    "mahasiswa aktif bekerja atau magang dalam memantau status
          - pengerjaan tugas perkuliahan. Kondisi tersebut " +           
      133 -    "disebabkan oleh padatnya jadwal di luar kelas sehingga me
          -nimbulkan kecenderungan menunda pekerjaan " +                 
      134 -    "(prokrastinasi) akibat tidak adanya alat bantu yang secar
          -a visual menampilkan daftar tugas yang telah, " +             
      135 -    "sedang, maupun belum dikerjakan. Ketiadaan sistem trackin
          -g yang sesuai dengan konteks akademik mahasiswa " +           
      136 -    "memperparah kondisi tersebut, karena alat manajemen tugas
          - yang tersedia pada umumnya bersifat umum dan " +             
      137 -    "tidak dirancang khusus untuk kebutuhan perkuliahan."     
      138 -  ),                                                          
      139 -  p(                                                          
      140 -    "Tujuan utama sistem ini adalah menyediakan antarmuka Kanb
          -an Board yang mudah digunakan, memungkinkan " +               
      141 -    "mahasiswa untuk mencatat tugas perkuliahan ke dalam Board
          - yang dikelompokkan sesuai mata kuliah, " +                   
      142 -    "memantau progres melalui perpindahan status tugas antar k
          -olom, serta memperoleh gambaran analitik " +                  
      143 -    "mengenai pola penyelesaian tugas. Dengan demikian, mahasi
          -swa dapat setiap saat melihat gambaran " +                    
      144 -    "menyeluruh mengenai beban tugas yang perlu diselesaikan t
          -anpa bergantung pada ingatan atau catatan " +                 
      145 -    "manual yang rentan terlewat."                            
      146 -  ),                                                          
      116 +  p("Sistem yang dikembangkan dalam penelitian ini adalah apli
          +kasi tracking tugas perkuliahan berbasis web dengan nama TaskF
          +low. Aplikasi ini dirancang untuk membantu mahasiswa dalam mem
          +antau dan mengelola tugas perkuliahan secara mandiri melalui r
          +epresentasi visual Kanban Board. Pengguna dapat mengelompokkan
          + tugas berdasarkan mata kuliah atau kebutuhan tertentu melalui
          + fitur Board (Workspace), lalu memantau status setiap tugas me
          +lalui kolom-kolom status pada Kanban Board. Aplikasi dibangun 
          +dengan arsitektur client-server, di mana backend NestJS menyed
          +iakan REST API dan frontend Nuxt 4 mengonsumsinya melalui komu
          +nikasi HTTP terautentikasi."),                                
      117 +  p("Permasalahan utama yang melatarbelakangi pengembangan sis
          +tem ini adalah kesulitan yang dihadapi oleh mahasiswa aktif be
          +kerja atau magang dalam memantau status pengerjaan tugas perku
          +liahan. Kondisi tersebut disebabkan oleh padatnya jadwal di lu
          +ar kelas sehingga menimbulkan kecenderungan menunda pekerjaan 
          +(prokrastinasi) akibat tidak adanya alat bantu yang secara vis
          +ual menampilkan daftar tugas yang telah, sedang, maupun belum 
          +dikerjakan."),                                                
      118 +  p("Tujuan utama sistem ini adalah menyediakan antarmuka Kanb
          +an Board yang mudah digunakan, memungkinkan mahasiswa untuk me
          +ncatat tugas perkuliahan ke dalam Board yang dikelompokkan ses
          +uai mata kuliah, memantau progres melalui perpindahan status t
          +ugas antar kolom, serta memperoleh gambaran analitik mengenai 
          +pola penyelesaian tugas."),                                   
      119    gap(),
      120  
      149 -  // ─── 4.2 ─────────────────────────────────────────────────
          -────────────────                                              
      121 +  // ── 4.2 ──────────────────────────────────────────────────
          +────────────────                                              
      122    h2("4.2 Analisis Kebutuhan Sistem"),
      123    gap(),
      152 -                                                              
      124    h3("4.2.1 Kebutuhan Fungsional"),
      154 -  p(                                                          
      155 -    "Kebutuhan fungsional mendefinisikan seluruh layanan, peri
          -laku, dan kemampuan yang wajib disediakan " +                 
      156 -    "oleh sistem kepada pengguna. Berdasarkan analisis source 
          -code yang dikembangkan, kebutuhan fungsional " +              
      157 -    "sistem TaskFlow adalah sebagai berikut."                 
      158 -  ),                                                          
      125 +  p("Kebutuhan fungsional mendefinisikan seluruh layanan, peri
          +laku, dan kemampuan yang wajib disediakan oleh sistem kepada p
          +engguna. Berdasarkan analisis source code yang dikembangkan, k
          +ebutuhan fungsional sistem TaskFlow adalah sebagai berikut."),
      126    gap(),
      160 -                                                              
      127    caption("Tabel 4.1 Kebutuhan Fungsional Sistem"),
      162 -  new Table({                                                 
      163 -    width: { size: 100, type: WidthType.PERCENTAGE },         
      164 -    rows: [                                                   
      165 -      headerRow(["Kode", "Fitur", "Deskripsi"]),              
      166 -      dataRow(["F01", "Registrasi Akun",                      
      167 -        "Pengguna dapat membuat akun baru menggunakan email da
          -n kata sandi. Sistem mengenkripsi kata sandi menggunakan bcryp
          -t sebelum disimpan ke basis data."]),                         
      168 -      dataRow(["F02", "Login",                                
      169 -        "Pengguna dapat masuk ke sistem menggunakan email dan 
          -kata sandi, atau melalui akun Google (OAuth 2.0). Sistem mener
          -bitkan access token (JWT, berlaku 15 menit) dan refresh token 
          -(berlaku 7 hari) yang disimpan sebagai cookie HTTP-only."]),  
      170 -      dataRow(["F03", "Logout",                               
      171 -        "Pengguna dapat mengakhiri sesi aktif. Sistem mencabut
          - refresh token dari basis data dan menghapus cookie autentikas
          -i."]),                                                        
      172 -      dataRow(["F04", "Manajemen Board",                      
      173 -        "Pengguna dapat membuat, mengubah nama, menghapus, dan
          - mencari Board. Saat Board dibuat, sistem otomatis membuat tig
          -a kolom default: Todo (TODO), Doing (IN_PROGRESS), dan Done (D
          -ONE)."]),                                                     
      174 -      dataRow(["F05", "Manajemen Kolom",                      
      175 -        "Pengguna dapat menambahkan kolom baru pada Board, men
          -gubah nama dan tipe kolom, menghapus kolom, serta mengubah uru
          -tan kolom melalui drag and drop."]),                          
      176 -      dataRow(["F06", "Manajemen Tugas",                      
      177 -        "Pengguna dapat membuat tugas (title, description, pri
          -ority, dueDate), melihat detail tugas, memperbarui tugas, dan 
          -menghapus tugas. Sistem otomatis menerapkan eskalasi prioritas
          - pada tugas yang mendekati tenggat waktu."]),                 
      178 -      dataRow(["F07", "Kanban Board",                         
      179 -        "Sistem menampilkan seluruh tugas dalam suatu Board se
          -cara visual melalui kolom-kolom status yang dapat dikustomisas
          -i. Pengguna dapat menambah kolom baru selain kolom default."])
          -,                                                             
      180 -      dataRow(["F08", "Perpindahan Status Tugas",             
      181 -        "Pengguna dapat memindahkan tugas ke kolom status lain
          - melalui drag and drop (move). Perpindahan antar kolom dicatat
          - sebagai aktivitas TASK_MOVED. Pengguna juga dapat mengubah ur
          -utan tugas dalam kolom yang sama (reorder, dicatat sebagai TAS
          -K_REORDERED)."]),                                             
      182 -      dataRow(["F09", "Monitoring Status Tugas",              
      183 -        "Pengguna dapat melihat status setiap tugas berdasarka
          -n posisi kartu pada kolom Kanban Board."]),                   
      184 -      dataRow(["F10", "Dashboard Analitik",                   
      185 -        "Sistem menyediakan halaman dashboard yang menampilkan
          - statistik ringkasan (total Board, total tugas, jumlah tugas s
          -elesai, tingkat penyelesaian), grafik tren penyelesaian tugas 
          -harian, dan distribusi tugas berdasarkan prioritas. Data dapat
          - difilter per Board dan rentang waktu (7, 14, atau 30 hari)."]
          -),                                                            
      186 -      dataRow(["F11", "Riwayat Aktivitas",                    
      187 -        "Sistem mencatat seluruh aktivitas pengguna (pembuatan
          -, pembaruan, perpindahan, pengurutan ulang, dan penghapusan tu
          -gas) dalam bentuk log. Pengguna dapat melihat timeline aktivit
          -as, heatmap 8 minggu, streak hari aktif, dan distribusi aksi p
          -er Board."]),                                                 
      188 -      dataRow(["F12", "Manajemen Profil",                     
      189 -        "Pengguna dapat memperbarui nama tampilan dan mengubah
          - kata sandi. Akun yang dibuat melalui Google OAuth tidak dapat
          - mengubah kata sandi."]),                                     
      190 -    ],                                                        
      191 -  }),                                                         
      128 +  new Table({ width: { size: 100, type: WidthType.PERCENTAGE }
          +, rows: [                                                     
      129 +    headerRow(["Kode", "Fitur", "Deskripsi"]),                
      130 +    dataRow(["F01","Registrasi Akun","Pengguna dapat membuat a
          +kun baru menggunakan email dan kata sandi. Sistem mengenkripsi
          + kata sandi menggunakan bcrypt sebelum disimpan."]),          
      131 +    dataRow(["F02","Login","Pengguna dapat masuk menggunakan e
          +mail/kata sandi atau akun Google (OAuth 2.0). Sistem menerbitk
          +an access token (JWT, 15 menit) dan refresh token (7 hari) seb
          +agai cookie HTTP-only."]),                                    
      132 +    dataRow(["F03","Logout","Pengguna dapat mengakhiri sesi ak
          +tif. Sistem mencabut refresh token dari basis data dan menghap
          +us cookie."]),                                                
      133 +    dataRow(["F04","Manajemen Board","Pengguna dapat membuat, 
          +mengubah nama, menghapus, dan mencari Board. Saat Board dibuat
          +, sistem otomatis membuat tiga kolom default: Todo, Doing, Don
          +e."]),                                                        
      134 +    dataRow(["F05","Manajemen Kolom","Pengguna dapat menambah,
          + mengubah, menghapus, dan mengurutkan ulang kolom pada Board m
          +elalui drag and drop."]),                                     
      135 +    dataRow(["F06","Manajemen Tugas","Pengguna dapat membuat, 
          +melihat, memperbarui, dan menghapus tugas (CRUD). Sistem mener
          +apkan eskalasi prioritas otomatis pada tugas yang mendekati te
          +nggat waktu."]),                                              
      136 +    dataRow(["F07","Kanban Board","Sistem menampilkan tugas da
          +lam kolom-kolom status yang dapat dikustomisasi jumlah dan uru
          +tannya."]),                                                   
      137 +    dataRow(["F08","Perpindahan Status Tugas","Pengguna dapat 
          +memindahkan tugas ke kolom lain (TASK_MOVED) atau mengurutkan 
          +ulang dalam kolom yang sama (TASK_REORDERED) melalui drag and 
          +drop."]),                                                     
      138 +    dataRow(["F09","Monitoring Status Tugas","Pengguna dapat m
          +elihat status tugas berdasarkan posisi kartu pada kolom Kanban
          + Board."]),                                                   
      139 +    dataRow(["F10","Dashboard Analitik","Sistem menyediakan st
          +atistik ringkasan, grafik tren penyelesaian harian, dan distri
          +busi tugas berdasarkan prioritas, dapat difilter per Board dan
          + rentang waktu."]),                                           
      140 +    dataRow(["F11","Riwayat Aktivitas","Sistem mencatat seluru
          +h aksi tugas (created, updated, moved, reordered, deleted). Pe
          +ngguna dapat melihat timeline, heatmap 8 minggu, streak, dan d
          +istribusi aksi."]),                                           
      141 +    dataRow(["F12","Manajemen Profil","Pengguna dapat memperba
          +rui nama tampilan dan mengubah kata sandi. Akun Google OAuth t
          +idak dapat mengubah kata sandi."]),                           
      142 +  ]}),                                                        
      143    gap(),
      193 -                                                              
      144    h3("4.2.2 Kebutuhan Non-Fungsional"),
      195 -  p(                                                          
      196 -    "Kebutuhan non-fungsional mendefinisikan batasan dan krite
          -ria kualitas yang harus dipenuhi oleh sistem " +              
      197 -    "di luar fungsi spesifiknya. Kebutuhan non-fungsional sist
          -em TaskFlow meliputi aspek-aspek berikut."                    
      198 -  ),                                                          
      145 +  p("Kebutuhan non-fungsional mendefinisikan batasan dan krite
          +ria kualitas yang harus dipenuhi oleh sistem di luar fungsi sp
          +esifiknya."),                                                 
      146    gap(),
      200 -                                                              
      147    caption("Tabel 4.2 Kebutuhan Non-Fungsional Sistem"),
      202 -  new Table({                                                 
      203 -    width: { size: 100, type: WidthType.PERCENTAGE },         
      204 -    rows: [                                                   
      205 -      headerRow(["No", "Aspek", "Deskripsi"]),                
      206 -      dataRow(["1", "Keamanan",                               
      207 -        "Seluruh endpoint API (kecuali auth) dilindungi dengan
          - JwtAuthGuard yang memvalidasi JWT Bearer token. Token disimpa
          -n dalam cookie HTTP-only (httpOnly, sameSite: lax) untuk mence
          -gah akses JavaScript. Refresh token rotation diterapkan sehing
          -ga setiap penggunaan token refresh menghasilkan pasangan token
          - baru dan token lama dinonaktifkan."]),                       
      208 -      dataRow(["2", "Kegunaan (Usability)",                   
      209 -        "Antarmuka menggunakan desain responsif berbasis Tailw
          -ind CSS yang mendukung mode terang dan gelap. Mekanisme drag a
          -nd drop (vue-draggable-plus) menyediakan interaksi intuitif un
          -tuk memindahkan tugas dan kolom tanpa memerlukan pelatihan khu
          -sus."]),                                                      
      210 -      dataRow(["3", "Keandalan (Reliability)",                
      211 -        "Operasi yang melibatkan lebih dari satu perubahan bas
          -is data (seperti pembuatan tugas, perpindahan tugas, dan pengu
          -rutan) menggunakan transaksi Prisma ($transaction) untuk menja
          -ga konsistensi data."]),                                      
      212 -      dataRow(["4", "Pemeliharaan (Maintainability)",         
      213 -        "Backend dikembangkan dengan arsitektur berlapis (modu
          -le → controller → service) mengikuti pola NestJS. Setiap modul
          - (auth, boards, columns, task, analytics, activities, users) b
          -erdiri sendiri dengan tanggung jawab yang jelas."]),          
      214 -      dataRow(["5", "Kompatibilitas",                         
      215 -        "Aplikasi berbasis web dan dapat diakses melalui peram
          -ban modern (Chrome, Firefox, Edge) tanpa instalasi tambahan."]
          -),                                                            
      216 -      dataRow(["6", "Kinerja (Performance)",                  
      217 -        "Sistem menerapkan optimistic UI update pada operasi d
          -rag and drop sehingga tampilan diperbarui langsung tanpa menun
          -ggu respons server. Apabila permintaan ke server gagal, sistem
          - melakukan refetch otomatis untuk menyinkronkan kembali."]),  
      218 -    ],                                                        
      219 -  }),                                                         
      148 +  new Table({ width: { size: 100, type: WidthType.PERCENTAGE }
          +, rows: [                                                     
      149 +    headerRow(["No","Aspek","Deskripsi"]),                    
      150 +    dataRow(["1","Keamanan","Seluruh endpoint API dilindungi J
          +wtAuthGuard. Token disimpan dalam cookie HTTP-only. Refresh to
          +ken rotation diterapkan pada setiap penggunaan."]),           
      151 +    dataRow(["2","Usability","Antarmuka responsif berbasis Tai
          +lwind CSS mendukung mode terang/gelap. Drag and drop intuitif 
          +melalui vue-draggable-plus."]),                               
      152 +    dataRow(["3","Reliability","Operasi multi-perubahan (buat 
          +tugas, pindah tugas, urutkan ulang) menggunakan transaksi Pris
          +ma ($transaction) untuk konsistensi data."]),                 
      153 +    dataRow(["4","Maintainability","Backend menggunakan arsite
          +ktur berlapis NestJS (module → controller → service) dengan tu
          +juh modul terpisah."]),                                       
      154 +    dataRow(["5","Kompatibilitas","Aplikasi web dapat diakses 
          +melalui peramban modern tanpa instalasi tambahan."]),         
      155 +    dataRow(["6","Performance","Optimistic UI update pada drag
          + and drop. Refetch otomatis dilakukan jika server mengembalika
          +n error."]),                                                  
      156 +  ]}),                                                        
      157    gap(),
      158  
      222 -  // ─── 4.3 ─────────────────────────────────────────────────
          -────────────────                                              
      159 +  // ── 4.3 ──────────────────────────────────────────────────
          +────────────────                                              
      160    h2("4.3 Perancangan Sistem"),
      161    gap(),
      162  
      163    h3("4.3.1 Use Case Diagram"),
      227 -  p(                                                          
      228 -    "Use case diagram menggambarkan interaksi antara aktor dan
          - sistem secara fungsional. " +                                
      229 -    "Pada sistem TaskFlow terdapat satu aktor utama, yaitu Pen
          -gguna (mahasiswa yang telah " +                               
      230 -    "terdaftar dan terautentikasi). Berikut adalah deskripsi a
          -ktor dan seluruh use case yang " +                            
      231 -    "terdapat dalam sistem berdasarkan source code yang diimpl
          -ementasikan."                                                 
      232 -  ),                                                          
      164 +  p("Use case diagram menggambarkan interaksi antara aktor dan
          + sistem. Pada sistem TaskFlow terdapat satu aktor utama, yaitu
          + Pengguna (mahasiswa yang telah terdaftar dan terautentikasi).
          +"),                                                           
      165    gap(),
      234 -                                                              
      166    caption("Tabel 4.3 Deskripsi Aktor"),
      236 -  new Table({                                                 
      237 -    width: { size: 100, type: WidthType.PERCENTAGE },         
      238 -    rows: [                                                   
      239 -      headerRow(["Aktor", "Deskripsi"]),                      
      240 -      dataRow(["Pengguna",                                    
      241 -        "Mahasiswa yang menggunakan aplikasi TaskFlow untuk me
          -ngelola dan memantau tugas perkuliahan. Aktor ini melakukan se
          -luruh interaksi terhadap sistem, mulai dari registrasi hingga 
          -pemantauan analitik aktivitas."]),                            
      242 -    ],                                                        
      243 -  }),                                                         
      167 +  new Table({ width: { size: 100, type: WidthType.PERCENTAGE }
          +, rows: [                                                     
      168 +    headerRow(["Aktor","Deskripsi"]),                         
      169 +    dataRow(["Pengguna","Mahasiswa yang menggunakan aplikasi T
          +askFlow untuk mengelola dan memantau tugas perkuliahan. Melaku
          +kan seluruh interaksi dari registrasi hingga pemantauan analit
          +ik."]),                                                       
      170 +  ]}),                                                        
      171    gap(),
      245 -                                                              
      172    caption("Tabel 4.4 Deskripsi Use Case"),
      247 -  new Table({                                                 
      248 -    width: { size: 100, type: WidthType.PERCENTAGE },         
      249 -    rows: [                                                   
      250 -      headerRow(["Kode UC", "Nama Use Case", "Deskripsi", "Pra
          -syarat"]),                                                    
      251 -      // Auth                                                 
      252 -      dataRow(["UC-01", "Registrasi",                         
      253 -        "Pengguna membuat akun baru dengan mengisi email, nama
          -, dan kata sandi.", "Belum memiliki akun"]),                  
      254 -      dataRow(["UC-02", "Login Email",                        
      255 -        "Pengguna masuk ke sistem menggunakan email dan kata s
          -andi.", "Memiliki akun terdaftar"]),                          
      256 -      dataRow(["UC-03", "Login Google",                       
      257 -        "Pengguna masuk ke sistem melalui akun Google (OAuth 2
          -.0).", "Memiliki akun Google"]),                              
      258 -      dataRow(["UC-04", "Refresh Token",                      
      259 -        "Sistem memperbarui access token yang kedaluwarsa meng
          -gunakan refresh token.", "Memiliki refresh token valid"]),    
      260 -      dataRow(["UC-05", "Logout",                             
      261 -        "Pengguna mengakhiri sesi aktif dan sistem menghapus c
          -ookie autentikasi.", "Sudah login"]),                         
      262 -      // Board                                                
      263 -      dataRow(["UC-06", "Membuat Board",                      
      264 -        "Pengguna membuat Board baru. Sistem otomatis membuat 
          -kolom Todo, Doing, Done.", "Sudah login"]),                   
      265 -      dataRow(["UC-07", "Melihat Daftar Board",               
      266 -        "Pengguna melihat seluruh Board miliknya, dapat dicari
          - berdasarkan nama.", "Sudah login"]),                         
      267 -      dataRow(["UC-08", "Membuka Board",                      
      268 -        "Pengguna membuka Board dan melihat Kanban Board beser
          -ta seluruh kolom dan tugas.", "Sudah login, memiliki Board"]),
      269 -      dataRow(["UC-09", "Mengubah Nama Board",                
      270 -        "Pengguna mengubah nama Board aktif.", "Sudah login, m
          -emiliki Board"]),                                             
      271 -      dataRow(["UC-10", "Menghapus Board",                    
      272 -        "Pengguna menghapus Board beserta seluruh kolom dan tu
          -gas di dalamnya (cascade delete).", "Sudah login, memiliki Boa
          -rd"]),                                                        
      273 -      // Column                                               
      274 -      dataRow(["UC-11", "Menambah Kolom",                     
      275 -        "Pengguna menambahkan kolom baru pada Board aktif deng
          -an nama dan tipe status.", "Sudah login, berada pada Board"]),
      276 -      dataRow(["UC-12", "Mengubah Kolom",                     
      277 -        "Pengguna mengubah nama dan tipe kolom.", "Sudah login
          -, memiliki kolom"]),                                          
      278 -      dataRow(["UC-13", "Menghapus Kolom",                    
      279 -        "Pengguna menghapus kolom beserta seluruh tugas di dal
          -amnya.", "Sudah login, memiliki kolom"]),                     
      280 -      dataRow(["UC-14", "Mengurutkan Ulang Kolom",            
      281 -        "Pengguna mengubah urutan kolom melalui drag and drop.
          -", "Sudah login, memiliki lebih dari satu kolom"]),           
      282 -      // Task                                                 
      283 -      dataRow(["UC-15", "Membuat Tugas",                      
      284 -        "Pengguna membuat tugas baru (title, description, prio
          -rity, dueDate) pada kolom yang dipilih.", "Sudah login, berada
          - pada Board"]),                                               
      285 -      dataRow(["UC-16", "Melihat Detail Tugas",               
      286 -        "Pengguna melihat detail tugas melalui modal.", "Sudah
          - login, memiliki tugas"]),                                    
      287 -      dataRow(["UC-17", "Mengubah Tugas",                     
      288 -        "Pengguna memperbarui informasi tugas. Sistem menghitu
          -ng ulang prioritas efektif jika prioritas atau tenggat waktu d
          -iubah.", "Sudah login, memiliki tugas"]),                     
      289 -      dataRow(["UC-18", "Menghapus Tugas",                    
      290 -        "Pengguna menghapus tugas dari Board.", "Sudah login, 
          -memiliki tugas"]),                                            
      291 -      dataRow(["UC-19", "Memindahkan Tugas Antar Kolom",      
      292 -        "Pengguna memindahkan tugas ke kolom berbeda melalui d
          -rag and drop (POST /tasks/:id/move).", "Sudah login, memiliki 
          -tugas"]),                                                     
      293 -      dataRow(["UC-20", "Mengurutkan Ulang Tugas",            
      294 -        "Pengguna mengubah urutan tugas dalam kolom yang sama 
          -melalui drag and drop (POST /tasks/:id/reorder).", "Sudah logi
          -n, memiliki tugas"]),                                         
      295 -      // Monitoring & Analytics                               
      296 -      dataRow(["UC-21", "Memantau Status Tugas",              
      297 -        "Pengguna melihat status tugas melalui posisi kartu pa
          -da Kanban Board.", "Sudah login, berada pada Board"]),        
      298 -      dataRow(["UC-22", "Melihat Dashboard",                  
      299 -        "Pengguna melihat statistik ringkasan, grafik tren pen
          -yelesaian, dan distribusi prioritas tugas.", "Sudah login"]), 
      300 -      dataRow(["UC-23", "Melihat Analitik",                   
      301 -        "Pengguna melihat analitik detail yang dapat difilter 
          -per Board dan rentang waktu.", "Sudah login"]),               
      302 -      dataRow(["UC-24", "Melihat Riwayat Aktivitas",          
      303 -        "Pengguna melihat timeline seluruh aktivitas tugas bes
          -erta heatmap dan statistik aktivitas.", "Sudah login"]),      
      304 -      // Profile                                              
      305 -      dataRow(["UC-25", "Memperbarui Profil",                 
      306 -        "Pengguna mengubah nama tampilan.", "Sudah login"]),  
      307 -      dataRow(["UC-26", "Mengubah Kata Sandi",                
      308 -        "Pengguna mengubah kata sandi akun. Tidak tersedia unt
          -uk akun OAuth.", "Sudah login dengan akun lokal"]),           
      309 -    ],                                                        
      310 -  }),                                                         
      173 +  new Table({ width: { size: 100, type: WidthType.PERCENTAGE }
          +, rows: [                                                     
      174 +    headerRow(["Kode UC","Nama Use Case","Deskripsi","Prasyara
          +t"]),                                                         
      175 +    dataRow(["UC-01","Registrasi","Membuat akun baru dengan em
          +ail, nama, dan kata sandi.","Belum memiliki akun"]),          
      176 +    dataRow(["UC-02","Login Email","Masuk dengan email dan kat
          +a sandi.","Memiliki akun lokal"]),                            
      177 +    dataRow(["UC-03","Login Google","Masuk melalui Google OAut
          +h 2.0.","Memiliki akun Google"]),                             
      178 +    dataRow(["UC-04","Refresh Token","Memperbarui access token
          + menggunakan refresh token.","Refresh token valid"]),         
      179 +    dataRow(["UC-05","Logout","Mengakhiri sesi dan menghapus c
          +ookie.","Sudah login"]),                                      
      180 +    dataRow(["UC-06","Membuat Board","Membuat Board baru; sist
          +em otomatis buat 3 kolom default.","Sudah login"]),           
      181 +    dataRow(["UC-07","Melihat Daftar Board","Melihat semua Boa
          +rd, dapat dicari berdasarkan nama.","Sudah login"]),          
      182 +    dataRow(["UC-08","Membuka Board","Membuka Board dan meliha
          +t Kanban Board.","Sudah login, memiliki Board"]),             
      183 +    dataRow(["UC-09","Mengubah Nama Board","Mengubah nama Boar
          +d aktif.","Sudah login, memiliki Board"]),                    
      184 +    dataRow(["UC-10","Menghapus Board","Menghapus Board + casc
          +ade delete semua kolom dan tugas.","Sudah login, memiliki Boar
          +d"]),                                                         
      185 +    dataRow(["UC-11","Menambah Kolom","Menambah kolom baru den
          +gan nama dan tipe status.","Sudah login, berada pada Board"]),
      186 +    dataRow(["UC-12","Mengubah Kolom","Mengubah nama dan tipe 
          +kolom.","Sudah login, memiliki kolom"]),                      
      187 +    dataRow(["UC-13","Menghapus Kolom","Menghapus kolom + casc
          +ade delete tugasnya.","Sudah login, memiliki kolom"]),        
      188 +    dataRow(["UC-14","Mengurutkan Ulang Kolom","Mengubah uruta
          +n kolom via drag and drop.","Sudah login, ≥2 kolom"]),        
      189 +    dataRow(["UC-15","Membuat Tugas","Membuat tugas (title, de
          +scription, priority, dueDate) pada kolom.","Sudah login, berad
          +a pada Board"]),                                              
      190 +    dataRow(["UC-16","Melihat Detail Tugas","Membuka modal det
          +ail tugas.","Sudah login, memiliki tugas"]),                  
      191 +    dataRow(["UC-17","Mengubah Tugas","Memperbarui tugas; sist
          +em hitung ulang prioritas efektif.","Sudah login, memiliki tug
          +as"]),                                                        
      192 +    dataRow(["UC-18","Menghapus Tugas","Menghapus tugas dari B
          +oard.","Sudah login, memiliki tugas"]),                       
      193 +    dataRow(["UC-19","Memindahkan Tugas Antar Kolom","Drag and
          + drop ke kolom berbeda (POST /tasks/:id/move).","Sudah login, 
          +memiliki tugas"]),                                            
      194 +    dataRow(["UC-20","Mengurutkan Ulang Tugas","Drag and drop 
          +dalam kolom sama (POST /tasks/:id/reorder).","Sudah login, mem
          +iliki tugas"]),                                               
      195 +    dataRow(["UC-21","Memantau Status Tugas","Melihat status t
          +ugas dari posisi kartu pada kolom.","Sudah login, berada pada 
          +Board"]),                                                     
      196 +    dataRow(["UC-22","Melihat Dashboard","Melihat statistik ri
          +ngkasan, tren, dan distribusi prioritas.","Sudah login"]),    
      197 +    dataRow(["UC-23","Melihat Analitik","Analitik detail, dapa
          +t difilter per Board dan rentang waktu.","Sudah login"]),     
      198 +    dataRow(["UC-24","Melihat Riwayat Aktivitas","Timeline akt
          +ivitas, heatmap 8 minggu, streak, distribusi aksi.","Sudah log
          +in"]),                                                        
      199 +    dataRow(["UC-25","Memperbarui Profil","Mengubah nama tampi
          +lan.","Sudah login"]),                                        
      200 +    dataRow(["UC-26","Mengubah Kata Sandi","Mengubah kata sand
          +i akun lokal.","Sudah login (akun lokal)"]),                  
      201 +  ]}),                                                        
      202    gap(),
      203 +  ...imageBlock("uc_diagram", "Gambar 4.1 Use Case Diagram Sis
          +tem TaskFlow"),                                               
      204  
      313 -  placeholder("[Gambar 4.1 Use Case Diagram — sisipkan diagram
          - di sini]"),                                                  
      314 -                                                              
      315 -  // ─── 4.3.2 ───────────────────────────────────────────────
          -────────────────                                              
      205    h3("4.3.2 Activity Diagram Registrasi"),
      317 -  p(                                                          
      318 -    "Activity diagram registrasi menggambarkan alur aktivitas 
          -ketika pengguna baru membuat akun " +                         
      319 -    "pada aplikasi TaskFlow. Pengguna mengisi formulir registr
          -asi yang dikirim ke endpoint " +                              
      320 -    "POST /auth/register. Sistem memvalidasi data, memeriksa k
          -eunikan email, mengenkripsi kata " +                          
      321 -    "sandi menggunakan bcrypt, menyimpan data pengguna, lalu m
          -enerbitkan pasangan access token " +                          
      322 -    "dan refresh token yang dikirim sebagai cookie HTTP-only d
          -an body respons."                                             
      323 -  ),                                                          
      206 +  p("Activity diagram registrasi menggambarkan alur aktivitas 
          +pendaftaran akun baru pada aplikasi TaskFlow melalui endpoint 
          +POST /auth/register. Sistem memvalidasi data, memeriksa keunik
          +an email, mengenkripsi kata sandi menggunakan bcrypt, menyimpa
          +n data pengguna, lalu menerbitkan pasangan access token dan re
          +fresh token."),                                               
      207    gap(),
      325 -                                                              
      208    caption("Tabel 4.5 Alur Aktivitas Registrasi"),
      327 -  new Table({                                                 
      328 -    width: { size: 100, type: WidthType.PERCENTAGE },         
      329 -    rows: [                                                   
      330 -      headerRow(["Langkah", "Pengguna", "Sistem"]),           
      331 -      dataRow(["1", "Membuka halaman /register", "-"]),       
      332 -      dataRow(["2", "Mengisi formulir (nama, email, kata sandi
          -)", "-"]),                                                    
      333 -      dataRow(["3", "Menekan tombol Daftar", "-"]),           
      334 -      dataRow(["4", "-", "Memvalidasi data (class-validator: I
          -sString, IsEmail, Length)"]),                                 
      335 -      dataRow(["4a", "Menerima pesan kesalahan validasi", "Men
          -gembalikan HTTP 400 Bad Request jika data tidak valid"]),     
      336 -      dataRow(["5", "-", "Memeriksa keunikan email pada tabel 
          -users"]),                                                     
      337 -      dataRow(["5a", "Menerima pesan email sudah terdaftar", "
          -Mengembalikan HTTP 400 jika email sudah digunakan"]),         
      338 -      dataRow(["6", "-", "Mengenkripsi kata sandi menggunakan 
          -bcrypt dengan SALT_ROUND konfigurasi"]),                      
      339 -      dataRow(["7", "-", "Menyimpan data pengguna baru ke tabe
          -l users dengan provider='local'"]),                           
      340 -      dataRow(["8", "-", "Menerbitkan access token (JWT, exp 1
          -5 menit) dan refresh token (exp 7 hari)"]),                   
      341 -      dataRow(["9", "-", "Menyimpan refresh token ke tabel ref
          -resh_tokens beserta IP dan user-agent"]),                     
      342 -      dataRow(["10", "-", "Mengatur cookie HTTP-only: access_t
          -oken (maxAge 15 menit), refresh_token (maxAge 7 hari)"]),     
      343 -      dataRow(["11", "Diarahkan ke halaman /dashboard", "Menge
          -mbalikan HTTP 201 dengan data pengguna dan token"]),          
      344 -    ],                                                        
      345 -  }),                                                         
      209 +  new Table({ width: { size: 100, type: WidthType.PERCENTAGE }
          +, rows: [                                                     
      210 +    headerRow(["Langkah","Pengguna","Sistem"]),               
      211 +    dataRow(["1","Membuka halaman /register","-"]),           
      212 +    dataRow(["2","Mengisi formulir (nama, email, kata sandi)",
          +"-"]),                                                        
      213 +    dataRow(["3","Menekan tombol Daftar","-"]),               
      214 +    dataRow(["4","-","Memvalidasi data (class-validator)"]),  
      215 +    dataRow(["4a","Menerima pesan kesalahan","HTTP 400 Bad Req
          +uest jika tidak valid"]),                                     
      216 +    dataRow(["5","-","Memeriksa keunikan email pada tabel user
          +s"]),                                                         
      217 +    dataRow(["5a","Menerima pesan email sudah digunakan","HTTP
          + 400 jika email sudah terdaftar"]),                           
      218 +    dataRow(["6","-","Enkripsi kata sandi dengan bcrypt"]),   
      219 +    dataRow(["7","-","Simpan pengguna ke tabel users (provider
          +='local')"]),                                                 
      220 +    dataRow(["8","-","Terbitkan access token (15 mnt) & refres
          +h token (7 hari)"]),                                          
      221 +    dataRow(["9","-","Simpan refresh token ke refresh_tokens (
          +IP + user-agent)"]),                                          
      222 +    dataRow(["10","-","Set cookie HTTP-only: access_token & re
          +fresh_token"]),                                               
      223 +    dataRow(["11","Diarahkan ke /dashboard","HTTP 201 dengan d
          +ata pengguna dan token"]),                                    
      224 +  ]}),                                                        
      225    gap(),
      226 +  ...imageBlock("activity_registrasi", "Gambar 4.2 Activity Di
          +agram Registrasi"),                                           
      227  
      348 -  placeholder("[Gambar 4.2 Activity Diagram Registrasi — sisip
          -kan diagram di sini]"),                                       
      349 -                                                              
      350 -  // ─── 4.3.3 ───────────────────────────────────────────────
          -────────────────                                              
      228    h3("4.3.3 Activity Diagram Login"),
      352 -  p(                                                          
      353 -    "Activity diagram login menggambarkan alur aktivitas ketik
          -a pengguna yang sudah memiliki akun " +                       
      354 -    "melakukan proses masuk ke dalam sistem. Sistem mendukung 
          -dua mekanisme login: email/kata sandi " +                     
      355 -    "(local) dan Google OAuth 2.0. Alur di bawah menggambarkan
          - login dengan email dan kata sandi " +                        
      356 -    "melalui endpoint POST /auth/login."                      
      357 -  ),                                                          
      229 +  p("Activity diagram login menggambarkan alur masuk ke sistem
          + menggunakan email dan kata sandi melalui endpoint POST /auth/
          +login. Sistem mendukung dua mekanisme login: email/kata sandi 
          +(local) dan Google OAuth 2.0."),                              
      230    gap(),
      359 -                                                              
      231    caption("Tabel 4.6 Alur Aktivitas Login"),
      361 -  new Table({                                                 
      362 -    width: { size: 100, type: WidthType.PERCENTAGE },         
      363 -    rows: [                                                   
      364 -      headerRow(["Langkah", "Pengguna", "Sistem"]),           
      365 -      dataRow(["1", "Membuka halaman /login", "-"]),          
      366 -      dataRow(["2", "Mengisi email dan kata sandi", "-"]),    
      367 -      dataRow(["3", "Menekan tombol Masuk", "-"]),            
      368 -      dataRow(["4", "-", "Memvalidasi format email dan data ma
          -sukan"]),                                                     
      369 -      dataRow(["4a", "Menerima pesan validasi gagal", "Mengemb
          -alikan HTTP 400 jika format tidak valid"]),                   
      370 -      dataRow(["5", "-", "Mencari pengguna berdasarkan email d
          -i tabel users"]),                                             
      371 -      dataRow(["5a", "Menerima pesan akun tidak ditemukan", "M
          -engembalikan HTTP 401 Unauthorized jika akun tidak ada"]),    
      372 -      dataRow(["6", "-", "Memverifikasi kata sandi menggunakan
          - bcrypt.compare()"]),                                         
      373 -      dataRow(["6a", "Menerima pesan kata sandi salah", "Menge
          -mbalikan HTTP 401 jika kata sandi tidak cocok"]),             
      374 -      dataRow(["6b", "-", "Menolak login jika akun adalah akun
          - Google OAuth (provider='google')"]),                         
      375 -      dataRow(["7", "-", "Menerbitkan access token (JWT) dan r
          -efresh token baru"]),                                         
      376 -      dataRow(["8", "-", "Menyimpan refresh token ke tabel ref
          -resh_tokens"]),                                               
      377 -      dataRow(["9", "-", "Mengatur cookie HTTP-only access_tok
          -en dan refresh_token"]),                                      
      378 -      dataRow(["10", "Diarahkan ke halaman /dashboard", "Menge
          -mbalikan HTTP 200 dengan accessToken dan refreshToken"]),     
      379 -    ],                                                        
      380 -  }),                                                         
      232 +  new Table({ width: { size: 100, type: WidthType.PERCENTAGE }
          +, rows: [                                                     
      233 +    headerRow(["Langkah","Pengguna","Sistem"]),               
      234 +    dataRow(["1","Membuka halaman /login","-"]),              
      235 +    dataRow(["2","Mengisi email dan kata sandi","-"]),        
      236 +    dataRow(["3","Menekan tombol Masuk","-"]),                
      237 +    dataRow(["4","-","Memvalidasi format data masukan"]),     
      238 +    dataRow(["4a","Menerima pesan validasi gagal","HTTP 400 ji
          +ka format tidak valid"]),                                     
      239 +    dataRow(["5","-","Mencari pengguna berdasarkan email"]),  
      240 +    dataRow(["5a","Menerima pesan akun tidak ditemukan","HTTP 
          +401 Unauthorized"]),                                          
      241 +    dataRow(["6","-","Cek provider='google' — tolak jika akun 
          +OAuth"]),                                                     
      242 +    dataRow(["7","-","Verifikasi kata sandi dengan bcrypt.comp
          +are()"]),                                                     
      243 +    dataRow(["7a","Menerima pesan kata sandi salah","HTTP 401 
          +Unauthorized"]),                                              
      244 +    dataRow(["8","-","Terbitkan access token & refresh token b
          +aru"]),                                                       
      245 +    dataRow(["9","-","Simpan refresh token, set cookie HTTP-on
          +ly"]),                                                        
      246 +    dataRow(["10","Diarahkan ke /dashboard","HTTP 200 dengan a
          +ccessToken & refreshToken"]),                                 
      247 +  ]}),                                                        
      248    gap(),
      249 +  ...imageBlock("activity_login", "Gambar 4.3 Activity Diagram
          + Login"),                                                     
      250  
      383 -  placeholder("[Gambar 4.3 Activity Diagram Login — sisipkan d
          -iagram di sini]"),                                            
      384 -                                                              
      385 -  // ─── 4.3.4 ───────────────────────────────────────────────
          -────────────────                                              
      251    h3("4.3.4 Activity Diagram Kelola Workspace"),
      387 -  p(                                                          
      388 -    "Activity diagram kelola Workspace (Board) menggambarkan a
          -lur aktivitas pembuatan, perubahan " +                        
      389 -    "nama, dan penghapusan Board. Seluruh endpoint Board mengg
          -unakan JwtAuthGuard yang memvalidasi " +                      
      390 -    "Bearer token dari header Authorization. Setiap operasi me
          -mvalidasi kepemilikan Board " +                               
      391 -    "(assertOwnership) sebelum melakukan perubahan."          
      392 -  ),                                                          
      252 +  p("Activity diagram kelola Workspace (Board) menggambarkan a
          +lur pembuatan, perubahan nama, dan penghapusan Board. Semua en
          +dpoint Board dilindungi JwtAuthGuard dan memvalidasi kepemilik
          +an Board (assertOwnership) sebelum setiap operasi. Saat Board 
          +dibuat, sistem otomatis membuat tiga kolom default dalam satu 
          +transaksi."),                                                 
      253    gap(),
      394 -                                                              
      254    caption("Tabel 4.7 Alur Aktivitas Pembuatan Board"),
      396 -  new Table({                                                 
      397 -    width: { size: 100, type: WidthType.PERCENTAGE },         
      398 -    rows: [                                                   
      399 -      headerRow(["Langkah", "Pengguna", "Sistem"]),           
      400 -      dataRow(["1", "Menekan tombol New board", "-"]),        
      401 -      dataRow(["2", "Mengisi nama Board pada modal (max 100 ka
          -rakter)", "-"]),                                              
      402 -      dataRow(["3", "Menekan tombol Simpan", "-"]),           
      403 -      dataRow(["4", "-", "Memvalidasi nama Board (IsString, Le
          -ngth 1–100)"]),                                               
      404 -      dataRow(["5", "-",                                      
      405 -        "Menyimpan Board baru ke tabel boards beserta tiga kol
          -om default: Todo (TODO, position 0), Doing (IN_PROGRESS, posit
          -ion 1), Done (DONE, position 2) — semua dalam satu transaksi"]
          -),                                                            
      406 -      dataRow(["6", "Browser diarahkan ke halaman /boards/:id 
          -(Kanban Board)", "Mengembalikan Board dengan kolom-kolom defau
          -lt"]),                                                        
      407 -    ],                                                        
      408 -  }),                                                         
      255 +  new Table({ width: { size: 100, type: WidthType.PERCENTAGE }
          +, rows: [                                                     
      256 +    headerRow(["Langkah","Pengguna","Sistem"]),               
      257 +    dataRow(["1","Menekan tombol New board","-"]),            
      258 +    dataRow(["2","Mengisi nama Board (max 100 karakter)","-"])
          +,                                                             
      259 +    dataRow(["3","Menekan Simpan","-"]),                      
      260 +    dataRow(["4","-","Validasi nama Board"]),                 
      261 +    dataRow(["5","-","Simpan Board + 3 kolom default dalam 1 t
          +ransaksi: Todo (TODO, pos 0), Doing (IN_PROGRESS, pos 1), Done
          + (DONE, pos 2)"]),                                            
      262 +    dataRow(["6","Redirect ke /boards/:id","Kembalikan Board d
          +engan kolom-kolom default"]),                                 
      263 +  ]}),                                                        
      264    gap(),
      410 -                                                              
      411 -  caption("Tabel 4.8 Alur Aktivitas Perubahan Nama Board"),   
      412 -  new Table({                                                 
      413 -    width: { size: 100, type: WidthType.PERCENTAGE },         
      414 -    rows: [                                                   
      415 -      headerRow(["Langkah", "Pengguna", "Sistem"]),           
      416 -      dataRow(["1", "Membuka menu aksi Board → pilih Rename bo
          -ard", "-"]),                                                  
      417 -      dataRow(["2", "Mengubah nama Board pada modal", "-"]),  
      418 -      dataRow(["3", "Menekan tombol Save changes", "-"]),     
      419 -      dataRow(["4", "-", "Memvalidasi kepemilikan Board oleh p
          -engguna (assertOwnership)"]),                                 
      420 -      dataRow(["4a", "Menerima error", "Mengembalikan HTTP 403
          - Forbidden jika Board bukan milik pengguna"]),                
      421 -      dataRow(["5", "-", "Memperbarui kolom name pada tabel bo
          -ards"]),                                                      
      422 -      dataRow(["6", "Nama Board diperbarui pada tampilan", "Me
          -ngembalikan data Board yang diperbarui"]),                    
      423 -    ],                                                        
      424 -  }),                                                         
      265 +  caption("Tabel 4.8 Alur Aktivitas Perubahan & Penghapusan Bo
          +ard"),                                                        
      266 +  new Table({ width: { size: 100, type: WidthType.PERCENTAGE }
          +, rows: [                                                     
      267 +    headerRow(["Operasi","Langkah Pengguna","Respons Sistem"])
          +,                                                             
      268 +    dataRow(["Ubah Nama","Menu aksi → Rename board → ubah nama
          + → Save","assertOwnership() → UPDATE boards → tampilan diperba
          +rui"]),                                                       
      269 +    dataRow(["Hapus","Menu aksi → Delete board → konfirmasi di
          +alog","assertOwnership() → DELETE boards (CASCADE) → redirect 
          +ke /boards"]),                                                
      270 +  ]}),                                                        
      271    gap(),
      272 +  ...imageBlock("activity_workspace", "Gambar 4.4 Activity Dia
          +gram Kelola Workspace"),                                      
      273  
      427 -  caption("Tabel 4.9 Alur Aktivitas Penghapusan Board"),      
      428 -  new Table({                                                 
      429 -    width: { size: 100, type: WidthType.PERCENTAGE },         
      430 -    rows: [                                                   
      431 -      headerRow(["Langkah", "Pengguna", "Sistem"]),           
      432 -      dataRow(["1", "Membuka menu aksi Board → pilih Delete bo
          -ard", "-"]),                                                  
      433 -      dataRow(["2", "Mengonfirmasi penghapusan pada dialog kon
          -firmasi", "-"]),                                              
      434 -      dataRow(["3", "-", "Memvalidasi kepemilikan Board (asser
          -tOwnership)"]),                                               
      435 -      dataRow(["4", "-",                                      
      436 -        "Menghapus Board dari tabel boards. Cascade delete oto
          -matis menghapus seluruh columns, tasks, dan activities yang te
          -rkait"]),                                                     
      437 -      dataRow(["5", "Browser diarahkan ke halaman /boards", "M
          -engembalikan { id, deleted: true }"]),                        
      438 -    ],                                                        
      439 -  }),                                                         
      440 -  gap(),                                                      
      441 -                                                              
      442 -  placeholder("[Gambar 4.4 Activity Diagram Kelola Workspace —
          - sisipkan diagram di sini]"),                                 
      443 -                                                              
      444 -  // ─── 4.3.5 ───────────────────────────────────────────────
          -────────────────                                              
      274    h3("4.3.5 Activity Diagram Kelola Tugas"),
      446 -  p(                                                          
      447 -    "Activity diagram kelola tugas menggambarkan alur CRUD tug
          -as pada Board. Tugas dibuat pada kolom " +                    
      448 -    "tertentu dan secara otomatis ditempatkan di posisi terakh
          -ir kolom tersebut (position = count). " +                     
      449 -    "Sistem juga menerapkan mekanisme eskalasi prioritas (prio
          -rity escalation) saat tugas dibuat atau " +                   
      450 -    "diperbarui: apabila tugas memiliki tenggat waktu yang dek
          -at, prioritas efektif (priority) dapat " +                    
      451 -    "dinaikkan secara otomatis di atas prioritas dasar (basePr
          -iority) yang ditetapkan pengguna. " +                         
      452 -    "Setiap operasi CRUD mencatat aktivitas ke tabel activitie
          -s."                                                           
      453 -  ),                                                          
      275 +  p("Activity diagram kelola tugas menggambarkan alur CRUD tug
          +as. Tugas baru ditempatkan di posisi terakhir kolom (position 
          += count). Sistem menerapkan eskalasi prioritas (priority-escal
          +ation.ts): jika tenggat waktu dekat, priority efektif dinaikka
          +n otomatis di atas basePriority. Setiap operasi dicatat ke tab
          +el activities."),                                             
      276    gap(),
      455 -                                                              
      456 -  caption("Tabel 4.10 Alur Aktivitas CRUD Tugas"),            
      457 -  new Table({                                                 
      458 -    width: { size: 100, type: WidthType.PERCENTAGE },         
      459 -    rows: [                                                   
      460 -      headerRow(["Operasi", "Endpoint", "Langkah Pengguna", "R
          -espons Sistem"]),                                             
      461 -      dataRow(["Create",                                      
      462 -        "POST /tasks",                                        
      463 -        "Menekan tombol tambah tugas → mengisi title, descript
          -ion, priority, dueDate → menekan Simpan",                     
      464 -        "Validasi data → hitung posisi (count tugas di kolom) 
          -→ terapkan eskalasi prioritas → simpan tugas → log TASK_CREATE
          -D → tugas muncul di kolom target"]),                          
      465 -      dataRow(["Read",                                        
      466 -        "GET /tasks/:id",                                     
      467 -        "Menekan kartu tugas pada Kanban Board",              
      468 -        "Validasi kepemilikan → menampilkan detail tugas pada 
          -modal"]),                                                     
      469 -      dataRow(["Update",                                      
      470 -        "PATCH /tasks/:id",                                   
      471 -        "Membuka modal detail → mengubah informasi → menekan S
          -impan",                                                       
      472 -        "Validasi kepemilikan → hitung ulang priority efektif 
          -jika priority/dueDate berubah → update basis data → log TASK_U
          -PDATED → tampilan diperbarui"]),                              
      473 -      dataRow(["Delete",                                      
      474 -        "DELETE /tasks/:id",                                  
      475 -        "Membuka modal detail → menekan tombol Hapus → mengonf
          -irmasi",                                                      
      476 -        "Validasi kepemilikan → hapus tugas → geser posisi tug
          -as di bawahnya (position - 1) dalam transaksi → log TASK_DELET
          -ED → kartu hilang dari Board"]),                              
      477 -    ],                                                        
      478 -  }),                                                         
      277 +  caption("Tabel 4.9 Alur Aktivitas CRUD Tugas"),             
      278 +  new Table({ width: { size: 100, type: WidthType.PERCENTAGE }
          +, rows: [                                                     
      279 +    headerRow(["Operasi","Endpoint","Langkah Pengguna","Respon
          +s Sistem"]),                                                  
      280 +    dataRow(["Create","POST /tasks","Buka form → isi data → Si
          +mpan","Validasi → hitung posisi → eskalasi prioritas → simpan 
          +→ log TASK_CREATED"]),                                        
      281 +    dataRow(["Read","GET /tasks/:id","Klik kartu tugas","Valid
          +asi kepemilikan → tampilkan detail di TaskModal"]),           
      282 +    dataRow(["Update","PATCH /tasks/:id","Buka modal → ubah da
          +ta → Simpan","Validasi kepemilikan → hitung ulang priority efe
          +ktif → update → log TASK_UPDATED"]),                          
      283 +    dataRow(["Delete","DELETE /tasks/:id","Klik Hapus → konfir
          +masi","Validasi kepemilikan → hapus + geser posisi (transaksi)
          + → log TASK_DELETED"]),                                       
      284 +  ]}),                                                        
      285    gap(),
      286 +  ...imageBlock("activity_tugas", "Gambar 4.5 Activity Diagram
          + Kelola Tugas"),                                              
      287  
      481 -  placeholder("[Gambar 4.5 Activity Diagram Kelola Tugas — sis
          -ipkan diagram di sini]"),                                     
      482 -                                                              
      483 -  // ─── 4.3.6 ───────────────────────────────────────────────
          -────────────────                                              
      288    h3("4.3.6 Activity Diagram Perubahan Status Tugas"),
      485 -  p(                                                          
      486 -    "Activity diagram perubahan status tugas menggambarkan dua
          - skenario perpindahan tugas pada " +                          
      487 -    "Kanban Board yang diimplementasikan melalui library vue-d
          -raggable-plus. Sistem membedakan " +                          
      488 -    "dua jenis operasi: (1) perpindahan tugas ke kolom berbeda
          - (Move), dan (2) pengurutan ulang " +                         
      489 -    "tugas dalam kolom yang sama (Reorder). Frontend menerapka
          -n optimistic UI update sehingga " +                           
      490 -    "tampilan diperbarui langsung sebelum respons server diter
          -ima; jika server mengembalikan error, " +                     
      491 -    "sistem melakukan refetch otomatis untuk menyinkronkan kem
          -bali."                                                        
      492 -  ),                                                          
      289 +  p("Sistem membedakan dua jenis operasi drag and drop: (1) Mo
          +ve — memindahkan tugas ke kolom berbeda melalui POST /tasks/:i
          +d/move, dan (2) Reorder — mengurutkan ulang tugas dalam kolom 
          +yang sama melalui POST /tasks/:id/reorder. Frontend menerapkan
          + optimistic UI update; jika server error, sistem melakukan ref
          +etch otomatis untuk sinkronisasi."),                          
      290    gap(),
      494 -                                                              
      495 -  caption("Tabel 4.11 Alur Aktivitas Perpindahan Tugas Antar K
          -olom (Move)"),                                                
      496 -  new Table({                                                 
      497 -    width: { size: 100, type: WidthType.PERCENTAGE },         
      498 -    rows: [                                                   
      499 -      headerRow(["Langkah", "Pengguna / Frontend", "Sistem (Ba
          -ckend)"]),                                                    
      500 -      dataRow(["1", "Menyeret kartu tugas dari kolom asal ke k
          -olom tujuan yang berbeda", "-"]),                             
      501 -      dataRow(["2", "Melepaskan kartu tugas pada kolom tujuan"
          -, "-"]),                                                      
      502 -      dataRow(["3", "Frontend memperbarui tampilan secara opti
          -mistic (kartu berpindah langsung)", "-"]),                    
      503 -      dataRow(["4", "Frontend memanggil POST /tasks/:id/move d
          -engan { targetColumnId, position }", "-"]),                   
      504 -      dataRow(["5", "-", "Validasi kepemilikan tugas dan kolom
          - tujuan"]),                                                   
      505 -      dataRow(["5a", "-", "Mengembalikan HTTP 400 jika kolom t
          -ujuan berada di Board berbeda"]),                             
      506 -      dataRow(["6", "-",                                      
      507 -        "Dalam transaksi: (a) geser posisi tugas di kolom asal
          -, (b) geser posisi di kolom tujuan, (c) update columnId dan po
          -sition tugas"]),                                              
      508 -      dataRow(["7", "-", "Log aktivitas TASK_MOVED: { fromColu
          -mnId, toColumnId, fromPosition, toPosition }"]),              
      509 -      dataRow(["8", "Tampilan tetap sesuai posisi baru", "Meng
          -embalikan data tugas yang diperbarui"]),                      
      510 -      dataRow(["8a", "Frontend refetch Board jika server error
          -", "-"]),                                                     
      511 -    ],                                                        
      512 -  }),                                                         
      291 +  caption("Tabel 4.10 Alur Aktivitas Perpindahan Tugas Antar K
          +olom (Move)"),                                                
      292 +  new Table({ width: { size: 100, type: WidthType.PERCENTAGE }
          +, rows: [                                                     
      293 +    headerRow(["Langkah","Pengguna / Frontend","Sistem (Backen
          +d)"]),                                                        
      294 +    dataRow(["1","Seret kartu tugas ke kolom tujuan yang berbe
          +da","-"]),                                                    
      295 +    dataRow(["2-3","Lepaskan; frontend optimistic update","-"]
          +),                                                            
      296 +    dataRow(["4","Frontend: POST /tasks/:id/move { targetColum
          +nId, position }","-"]),                                       
      297 +    dataRow(["5","-","Validasi kepemilikan; HTTP 400 jika Boar
          +d berbeda"]),                                                 
      298 +    dataRow(["6","-","Transaksi: geser kolom asal → geser kolo
          +m tujuan → UPDATE columnId & position"]),                     
      299 +    dataRow(["7","-","Log TASK_MOVED: { fromColumnId, toColumn
          +Id, fromPosition, toPosition }"]),                            
      300 +    dataRow(["8/8a","Tampilan sesuai posisi baru / refetch jik
          +a error","-"]),                                               
      301 +  ]}),                                                        
      302    gap(),
      514 -                                                              
      515 -  caption("Tabel 4.12 Alur Aktivitas Pengurutan Ulang Tugas da
          -lam Kolom (Reorder)"),                                        
      516 -  new Table({                                                 
      517 -    width: { size: 100, type: WidthType.PERCENTAGE },         
      518 -    rows: [                                                   
      519 -      headerRow(["Langkah", "Pengguna / Frontend", "Sistem (Ba
          -ckend)"]),                                                    
      520 -      dataRow(["1", "Menyeret kartu tugas ke posisi baru dalam
          - kolom yang sama", "-"]),                                     
      521 -      dataRow(["2", "Melepaskan kartu tugas", "-"]),          
      522 -      dataRow(["3", "Frontend memperbarui tampilan secara opti
          -mistic", "-"]),                                               
      523 -      dataRow(["4", "Frontend memanggil POST /tasks/:id/reorde
          -r dengan { position }", "-"]),                                
      524 -      dataRow(["5", "-", "Validasi kepemilikan tugas"]),      
      525 -      dataRow(["6", "-",                                      
      526 -        "Dalam transaksi: geser posisi tugas yang terpengaruh 
          -(increment/decrement), update posisi tugas yang dipindah"]),  
      527 -      dataRow(["7", "-", "Log aktivitas TASK_REORDERED: { colu
          -mnId, fromPosition, toPosition }"]),                          
      528 -    ],                                                        
      529 -  }),                                                         
      303 +  caption("Tabel 4.11 Alur Aktivitas Pengurutan Ulang Tugas da
          +lam Kolom (Reorder)"),                                        
      304 +  new Table({ width: { size: 100, type: WidthType.PERCENTAGE }
          +, rows: [                                                     
      305 +    headerRow(["Langkah","Pengguna / Frontend","Sistem (Backen
          +d)"]),                                                        
      306 +    dataRow(["1","Seret kartu ke posisi baru dalam kolom yang 
          +sama","-"]),                                                  
      307 +    dataRow(["2-3","Lepaskan; frontend optimistic update","-"]
          +),                                                            
      308 +    dataRow(["4","Frontend: POST /tasks/:id/reorder { position
          + }","-"]),                                                    
      309 +    dataRow(["5","-","Validasi kepemilikan"]),                
      310 +    dataRow(["6","-","Transaksi: increment/decrement posisi tu
          +gas yang terpengaruh → UPDATE posisi tugas"]),                
      311 +    dataRow(["7","-","Log TASK_REORDERED: { columnId, fromPosi
          +tion, toPosition }"]),                                        
      312 +  ]}),                                                        
      313    gap(),
      314 +  ...imageBlock("activity_move", "Gambar 4.6a Activity Diagram
          + Perpindahan Tugas Antar Kolom (Move)"),                      
      315 +  ...imageBlock("activity_reorder", "Gambar 4.6b Activity Diag
          +ram Pengurutan Ulang Tugas (Reorder)"),                       
      316  
      532 -  placeholder("[Gambar 4.6 Activity Diagram Perubahan Status T
          -ugas — sisipkan diagram di sini]"),                           
      533 -                                                              
      534 -  // ─── 4.3.7 ───────────────────────────────────────────────
          -────────────────                                              
      317    h3("4.3.7 Class Diagram"),
      536 -  p(                                                          
      537 -    "Class diagram menggambarkan struktur statis sistem berdas
          -arkan model data yang didefinisikan " +                       
      538 -    "dalam skema Prisma dan arsitektur service backend. Sistem
          - terdiri dari enam model utama " +                            
      539 -    "yang saling berelasi. Nama tabel basis data menggunakan s
          -nake_case sedangkan nama kelas " +                            
      540 -    "pada aplikasi menggunakan PascalCase sesuai konvensi Pris
          -ma."                                                          
      541 -  ),                                                          
      318 +  p("Class diagram menggambarkan struktur statis sistem berdas
          +arkan model data Prisma dan arsitektur service backend. Sistem
          + terdiri dari enam model utama yang saling berelasi. Nama tabe
          +l basis data menggunakan snake_case sedangkan nama kelas pada 
          +aplikasi menggunakan PascalCase sesuai konvensi Prisma."),    
      319    gap(),
      543 -                                                              
      544 -  caption("Tabel 4.13 Deskripsi Class Diagram"),              
      545 -  new Table({                                                 
      546 -    width: { size: 100, type: WidthType.PERCENTAGE },         
      547 -    rows: [                                                   
      548 -      headerRow(["Kelas", "Atribut Utama", "Relasi"]),        
      549 -      dataRow(["User",                                        
      550 -        "id: UUID (PK)\nemail: String (unique)\npassword: Stri
          -ng?\nname: String?\nprovider: String ('local'|'google')\ngoogl
          -eId: String?\navatarUrl: String?\ncreatedAt: DateTime\nupdated
          -At: DateTime",                                                
      551 -        "1 User → * RefreshToken\n1 User → * Board"]),        
      552 -      dataRow(["RefreshToken",                                
      553 -        "id: UUID (PK)\ntoken: String (unique)\nuserId: UUID (
          -FK)\nip: String\ndevice: String\ncreatedAt: DateTime\nexpiresA
          -t: DateTime\nrevoked: Boolean",                               
      554 -        "* RefreshToken → 1 User"]),                          
      555 -      dataRow(["Board",                                       
      556 -        "id: UUID (PK)\nname: String\nuserId: UUID (FK)\ncreat
          -edAt: DateTime\nupdatedAt: DateTime",                         
      557 -        "* Board → 1 User\n1 Board → * Column\n1 Board → * Act
          -ivity"]),                                                     
      558 -      dataRow(["Column",                                      
      559 -        "id: UUID (PK)\nname: String\nposition: Int\ntype: Col
          -umnType (TODO|IN_PROGRESS|DONE)\nboardId: UUID (FK)",         
      560 -        "* Column → 1 Board\n1 Column → * Task"]),            
      561 -      dataRow(["Task",                                        
      562 -        "id: UUID (PK)\ntitle: String\ndescription: String?\np
          -riority: TaskPriority (LOW|MEDIUM|HIGH)\nbasePriority: TaskPri
          -ority\nposition: Int\ndueDate: DateTime?\ncolumnId: UUID (FK)\
          -ncreatedAt: DateTime\nupdatedAt: DateTime",                   
      563 -        "* Task → 1 Column\n1 Task → * Activity (opsional)"]),
      564 -      dataRow(["Activity",                                    
      565 -        "id: UUID (PK)\naction: ActivityAction\n(TASK_CREATED|
          -TASK_UPDATED|\nTASK_MOVED|TASK_DELETED|\nTASK_REORDERED)\nmeta
          -data: JSON?\nboardId: UUID (FK)\ntaskId: UUID? (FK, SET NULL)\
          -ncreatedAt: DateTime",                                        
      566 -        "* Activity → 1 Board\n* Activity → 0..1 Task"]),     
      567 -    ],                                                        
      568 -  }),                                                         
      320 +  caption("Tabel 4.12 Deskripsi Class Diagram"),              
      321 +  new Table({ width: { size: 100, type: WidthType.PERCENTAGE }
          +, rows: [                                                     
      322 +    headerRow(["Kelas","Atribut Utama","Relasi"]),            
      323 +    dataRow(["User","id: UUID\nemail: String (unique)\npasswor
          +d: String?\nname: String?\nprovider: String\ngoogleId: String?
          +\navatarUrl: String?","1 User → * RefreshToken\n1 User → * Boa
          +rd"]),                                                        
      324 +    dataRow(["RefreshToken","id: UUID\ntoken: String (unique)\
          +nuserId: UUID (FK)\nip: String\ndevice: String\nexpiresAt: Dat
          +eTime\nrevoked: Boolean","* RefreshToken → 1 User"]),         
      325 +    dataRow(["Board (Workspace)","id: UUID\nname: String\nuser
          +Id: UUID (FK)","* Board → 1 User\n1 Board → * Column\n1 Board 
          +→ * Activity"]),                                              
      326 +    dataRow(["Column","id: UUID\nname: String\nposition: Int\n
          +type: ColumnType\nboardId: UUID (FK)","* Column → 1 Board\n1 C
          +olumn → * Task"]),                                            
      327 +    dataRow(["Task","id: UUID\ntitle: String\ndescription: Str
          +ing?\npriority: TaskPriority\nbasePriority: TaskPriority\nposi
          +tion: Int\ndueDate: DateTime?\ncolumnId: UUID (FK)","* Task → 
          +1 Column\n1 Task → * Activity (opsional)"]),                  
      328 +    dataRow(["Activity","id: UUID\naction: ActivityAction\nmet
          +adata: JSON?\nboardId: UUID (FK)\ntaskId: UUID? (FK, SET NULL)
          +","* Activity → 1 Board\n* Activity → 0..1 Task"]),           
      329 +  ]}),                                                        
      330    gap(),
      331 +  ...imageBlock("class_diagram", "Gambar 4.7 Class Diagram Sis
          +tem TaskFlow"),                                               
      332  
      571 -  placeholder("[Gambar 4.7 Class Diagram — sisipkan diagram di
          - sini]"),                                                     
      572 -                                                              
      573 -  // ─── 4.4 ─────────────────────────────────────────────────
          -────────────────                                              
      333 +  // ── 4.4 ──────────────────────────────────────────────────
          +────────────────                                              
      334    h2("4.4 Perancangan Basis Data"),
      335    gap(),
      336  
      337    h3("4.4.1 Entity Relationship Diagram"),
      578 -  p(                                                          
      579 -    "Entity Relationship Diagram (ERD) menggambarkan relasi an
          -tar entitas dalam basis data " +                              
      580 -    "PostgreSQL yang dikelola melalui Prisma ORM. Sistem memil
          -iki enam entitas utama dengan " +                             
      581 -    "relasi bertipe One-to-Many. Seluruh primary key menggunak
          -an tipe UUID. Relasi cascade " +                              
      582 -    "delete diterapkan pada hubungan Board → Column → Task seh
          -ingga penghapusan Board secara " +                            
      583 -    "otomatis menghapus seluruh data yang bergantung padanya."
      584 -  ),                                                          
      338 +  p("Entity Relationship Diagram (ERD) menggambarkan relasi an
          +tar entitas dalam basis data PostgreSQL yang dikelola melalui 
          +Prisma ORM. Sistem memiliki enam entitas dengan relasi One-to-
          +Many. Seluruh primary key menggunakan tipe UUID. Cascade delet
          +e diterapkan pada Board → Column → Task sehingga penghapusan B
          +oard menghapus seluruh data terkait."),                       
      339    gap(),
      586 -                                                              
      587 -  caption("Tabel 4.14 Relasi Antar Entitas Basis Data"),      
      588 -  new Table({                                                 
      589 -    width: { size: 100, type: WidthType.PERCENTAGE },         
      590 -    rows: [                                                   
      591 -      headerRow(["Entitas Induk", "Entitas Anak", "Kardinalita
          -s", "On Delete"]),                                            
      592 -      dataRow(["users", "refresh_tokens", "One-to-Many", "Casc
          -ade"]),                                                       
      593 -      dataRow(["users", "boards", "One-to-Many", "Cascade"]), 
      594 -      dataRow(["boards", "columns", "One-to-Many", "Cascade"])
          -,                                                             
      595 -      dataRow(["boards", "activities", "One-to-Many", "Cascade
          -"]),                                                          
      596 -      dataRow(["columns", "tasks", "One-to-Many", "Cascade"]),
      597 -      dataRow(["tasks", "activities (task_id)", "One-to-Many (
          -opsional)", "Set Null"]),                                     
      598 -    ],                                                        
      599 -  }),                                                         
      340 +  caption("Tabel 4.13 Relasi Antar Entitas Basis Data"),      
      341 +  new Table({ width: { size: 100, type: WidthType.PERCENTAGE }
          +, rows: [                                                     
      342 +    headerRow(["Entitas Induk","Entitas Anak","Kardinalitas","
          +On Delete"]),                                                 
      343 +    dataRow(["users","refresh_tokens","One-to-Many","Cascade"]
          +),                                                            
      344 +    dataRow(["users","boards","One-to-Many","Cascade"]),      
      345 +    dataRow(["boards","columns","One-to-Many","Cascade"]),    
      346 +    dataRow(["boards","activities","One-to-Many","Cascade"]), 
      347 +    dataRow(["columns","tasks","One-to-Many","Cascade"]),     
      348 +    dataRow(["tasks","activities (task_id)","One-to-Many (opsi
          +onal)","Set Null"]),                                          
      349 +  ]}),                                                        
      350    gap(),
      351 +  ...imageBlock("erd", "Gambar 4.8 Entity Relationship Diagram
          + Sistem TaskFlow"),                                           
      352  
      602 -  placeholder("[Gambar 4.8 Entity Relationship Diagram — sisip
          -kan diagram di sini]"),                                       
      603 -                                                              
      353    h3("4.4.2 Struktur Tabel"),
      605 -  p(                                                          
      606 -    "Berikut adalah struktur lengkap tabel basis data sistem T
          -askFlow berdasarkan definisi " +                              
      607 -    "skema Prisma yang diimplementasikan."                    
      608 -  ),                                                          
      354 +  p("Berikut adalah struktur lengkap tabel basis data sistem T
          +askFlow berdasarkan skema Prisma yang diimplementasikan."),   
      355    gap(),
      610 -                                                              
      611 -  caption("Tabel 4.15 Struktur Tabel users"),                 
      612 -  new Table({                                                 
      613 -    width: { size: 100, type: WidthType.PERCENTAGE },         
      614 -    rows: [                                                   
      615 -      headerRow(["Kolom", "Tipe Data", "Constraint", "Keterang
          -an"]),                                                        
      616 -      dataRow(["id", "UUID", "PK, DEFAULT uuid()", "Identifika
          -si unik pengguna"]),                                          
      617 -      dataRow(["email", "VARCHAR", "UNIQUE, NOT NULL", "Alamat
          - email pengguna"]),                                           
      618 -      dataRow(["password", "VARCHAR", "NULLABLE", "Hash bcrypt
          - (null untuk akun OAuth)"]),                                  
      619 -      dataRow(["name", "VARCHAR", "NULLABLE", "Nama tampilan p
          -engguna"]),                                                   
      620 -      dataRow(["provider", "VARCHAR", "NOT NULL, DEFAULT 'loca
          -l'", "'local' untuk email/password, 'google' untuk OAuth"]),  
      621 -      dataRow(["google_id", "VARCHAR", "UNIQUE, NULLABLE", "ID
          - akun Google OAuth"]),                                        
      622 -      dataRow(["avatar_url", "VARCHAR", "NULLABLE", "URL foto 
          -profil dari Google"]),                                        
      623 -      dataRow(["created_at", "TIMESTAMP", "NOT NULL, DEFAULT n
          -ow()", "Waktu pembuatan akun"]),                              
      624 -      dataRow(["updated_at", "TIMESTAMP", "NOT NULL, @updatedA
          -t", "Waktu pembaruan terakhir"]),                             
      625 -    ],                                                        
      626 -  }),                                                         
      356 +  caption("Tabel 4.14 Struktur Tabel users"),                 
      357 +  new Table({ width: { size: 100, type: WidthType.PERCENTAGE }
          +, rows: [                                                     
      358 +    headerRow(["Kolom","Tipe Data","Constraint","Keterangan"])
          +,                                                             
      359 +    dataRow(["id","UUID","PK, DEFAULT uuid()","Identifikasi un
          +ik pengguna"]),                                               
      360 +    dataRow(["email","VARCHAR","UNIQUE, NOT NULL","Alamat emai
          +l pengguna"]),                                                
      361 +    dataRow(["password","VARCHAR","NULLABLE","Hash bcrypt (nul
          +l untuk akun OAuth)"]),                                       
      362 +    dataRow(["name","VARCHAR","NULLABLE","Nama tampilan penggu
          +na"]),                                                        
      363 +    dataRow(["provider","VARCHAR","NOT NULL, DEFAULT 'local'",
          +"'local' atau 'google'"]),                                    
      364 +    dataRow(["google_id","VARCHAR","UNIQUE, NULLABLE","ID akun
          + Google OAuth"]),                                             
      365 +    dataRow(["avatar_url","VARCHAR","NULLABLE","URL foto profi
          +l Google"]),                                                  
      366 +    dataRow(["created_at","TIMESTAMP","NOT NULL, DEFAULT now()
          +","Waktu pembuatan akun"]),                                   
      367 +    dataRow(["updated_at","TIMESTAMP","NOT NULL, @updatedAt","
          +Waktu pembaruan terakhir"]),                                  
      368 +  ]}),                                                        
      369    gap(),
      628 -                                                              
      629 -  caption("Tabel 4.16 Struktur Tabel refresh_tokens"),        
      630 -  new Table({                                                 
      631 -    width: { size: 100, type: WidthType.PERCENTAGE },         
      632 -    rows: [                                                   
      633 -      headerRow(["Kolom", "Tipe Data", "Constraint", "Keterang
          -an"]),                                                        
      634 -      dataRow(["id", "UUID", "PK", "Identifikasi unik token"])
          -,                                                             
      635 -      dataRow(["token", "VARCHAR", "UNIQUE, NOT NULL", "Nilai 
          -refresh token"]),                                             
      636 -      dataRow(["user_id", "UUID", "FK → users(id), CASCADE", "
          -Pemilik token"]),                                             
      637 -      dataRow(["ip", "VARCHAR", "NOT NULL", "IP address saat t
          -oken dibuat"]),                                               
      638 -      dataRow(["device", "VARCHAR", "NOT NULL", "User-agent pe
          -rangkat"]),                                                   
      639 -      dataRow(["created_at", "TIMESTAMP", "NOT NULL", "Waktu t
          -oken dibuat"]),                                               
      640 -      dataRow(["expires_at", "TIMESTAMP", "NOT NULL, INDEX", "
          -Waktu kedaluwarsa (7 hari)"]),                                
      641 -      dataRow(["revoked", "BOOLEAN", "NOT NULL, DEFAULT false"
          -, "Status pencabutan token"]),                                
      642 -    ],                                                        
      643 -  }),                                                         
      370 +  caption("Tabel 4.15 Struktur Tabel refresh_tokens"),        
      371 +  new Table({ width: { size: 100, type: WidthType.PERCENTAGE }
          +, rows: [                                                     
      372 +    headerRow(["Kolom","Tipe Data","Constraint","Keterangan"])
          +,                                                             
      373 +    dataRow(["id","UUID","PK","Identifikasi unik token"]),    
      374 +    dataRow(["token","VARCHAR","UNIQUE, NOT NULL","Nilai refre
          +sh token"]),                                                  
      375 +    dataRow(["user_id","UUID","FK → users(id), CASCADE","Pemil
          +ik token"]),                                                  
      376 +    dataRow(["ip","VARCHAR","NOT NULL","IP address saat token 
          +dibuat"]),                                                    
      377 +    dataRow(["device","VARCHAR","NOT NULL","User-agent perangk
          +at"]),                                                        
      378 +    dataRow(["created_at","TIMESTAMP","NOT NULL","Waktu dibuat
          +"]),                                                          
      379 +    dataRow(["expires_at","TIMESTAMP","NOT NULL, INDEX","Waktu
          + kedaluwarsa (7 hari)"]),                                     
      380 +    dataRow(["revoked","BOOLEAN","NOT NULL, DEFAULT false","St
          +atus pencabutan token"]),                                     
      381 +  ]}),                                                        
      382    gap(),
      645 -                                                              
      646 -  caption("Tabel 4.17 Struktur Tabel boards"),                
      647 -  new Table({                                                 
      648 -    width: { size: 100, type: WidthType.PERCENTAGE },         
      649 -    rows: [                                                   
      650 -      headerRow(["Kolom", "Tipe Data", "Constraint", "Keterang
          -an"]),                                                        
      651 -      dataRow(["id", "UUID", "PK", "Identifikasi unik Board"])
          -,                                                             
      652 -      dataRow(["name", "VARCHAR", "NOT NULL, max 100 karakter"
          -, "Nama Board"]),                                             
      653 -      dataRow(["user_id", "UUID", "FK → users(id), CASCADE, IN
          -DEX", "Pemilik Board"]),                                      
      654 -      dataRow(["created_at", "TIMESTAMP", "NOT NULL", "Waktu p
          -embuatan"]),                                                  
      655 -      dataRow(["updated_at", "TIMESTAMP", "NOT NULL", "Waktu p
          -embaruan terakhir"]),                                         
      656 -    ],                                                        
      657 -  }),                                                         
      383 +  caption("Tabel 4.16 Struktur Tabel boards"),                
      384 +  new Table({ width: { size: 100, type: WidthType.PERCENTAGE }
          +, rows: [                                                     
      385 +    headerRow(["Kolom","Tipe Data","Constraint","Keterangan"])
          +,                                                             
      386 +    dataRow(["id","UUID","PK","Identifikasi unik Board"]),    
      387 +    dataRow(["name","VARCHAR","NOT NULL, max 100 kar.","Nama B
          +oard"]),                                                      
      388 +    dataRow(["user_id","UUID","FK → users(id), CASCADE, INDEX"
          +,"Pemilik Board"]),                                           
      389 +    dataRow(["created_at","TIMESTAMP","NOT NULL","Waktu pembua
          +tan"]),                                                       
      390 +    dataRow(["updated_at","TIMESTAMP","NOT NULL","Waktu pembar
          +uan terakhir"]),                                              
      391 +  ]}),                                                        
      392    gap(),
      659 -                                                              
      660 -  caption("Tabel 4.18 Struktur Tabel columns"),               
      661 -  new Table({                                                 
      662 -    width: { size: 100, type: WidthType.PERCENTAGE },         
      663 -    rows: [                                                   
      664 -      headerRow(["Kolom", "Tipe Data", "Constraint", "Keterang
          -an"]),                                                        
      665 -      dataRow(["id", "UUID", "PK", "Identifikasi unik kolom"])
          -,                                                             
      666 -      dataRow(["name", "VARCHAR", "NOT NULL, max 50 karakter",
          - "Nama kolom"]),                                              
      667 -      dataRow(["position", "INTEGER", "NOT NULL", "Urutan tamp
          -il kolom pada Board"]),                                       
      668 -      dataRow(["type", "ENUM(ColumnType)", "NOT NULL, DEFAULT 
          -'TODO'", "Tipe semantik: TODO, IN_PROGRESS, atau DONE"]),     
      669 -      dataRow(["board_id", "UUID", "FK → boards(id), CASCADE, 
          -INDEX", "Board tempat kolom berada"]),                        
      670 -    ],                                                        
      671 -  }),                                                         
      393 +  caption("Tabel 4.17 Struktur Tabel columns"),               
      394 +  new Table({ width: { size: 100, type: WidthType.PERCENTAGE }
          +, rows: [                                                     
      395 +    headerRow(["Kolom","Tipe Data","Constraint","Keterangan"])
          +,                                                             
      396 +    dataRow(["id","UUID","PK","Identifikasi unik kolom"]),    
      397 +    dataRow(["name","VARCHAR","NOT NULL, max 50 kar.","Nama ko
          +lom"]),                                                       
      398 +    dataRow(["position","INTEGER","NOT NULL","Urutan tampil ko
          +lom pada Board"]),                                            
      399 +    dataRow(["type","ENUM(ColumnType)","NOT NULL, DEFAULT 'TOD
          +O'","TODO, IN_PROGRESS, atau DONE"]),                         
      400 +    dataRow(["board_id","UUID","FK → boards(id), CASCADE, INDE
          +X","Board tempat kolom berada"]),                             
      401 +  ]}),                                                        
      402    gap(),
      673 -                                                              
      674 -  caption("Tabel 4.19 Struktur Tabel tasks"),                 
      675 -  new Table({                                                 
      676 -    width: { size: 100, type: WidthType.PERCENTAGE },         
      677 -    rows: [                                                   
      678 -      headerRow(["Kolom", "Tipe Data", "Constraint", "Keterang
          -an"]),                                                        
      679 -      dataRow(["id", "UUID", "PK", "Identifikasi unik tugas"])
          -,                                                             
      680 -      dataRow(["title", "VARCHAR", "NOT NULL, max 200 karakter
          -", "Judul tugas"]),                                           
      681 -      dataRow(["description", "TEXT", "NULLABLE, max 2000 kara
          -kter", "Deskripsi tugas"]),                                   
      682 -      dataRow(["priority", "ENUM(TaskPriority)", "NOT NULL, DE
          -FAULT 'MEDIUM'", "Prioritas efektif yang ditampilkan (dapat di
          -naikkan otomatis)"]),                                         
      683 -      dataRow(["base_priority", "ENUM(TaskPriority)", "NOT NUL
          -L, DEFAULT 'MEDIUM'", "Prioritas yang ditetapkan pengguna seca
          -ra manual"]),                                                 
      684 -      dataRow(["position", "INTEGER", "NOT NULL", "Urutan tamp
          -il dalam kolom"]),                                            
      685 -      dataRow(["due_date", "TIMESTAMP", "NULLABLE, INDEX", "Te
          -nggat waktu tugas"]),                                         
      686 -      dataRow(["column_id", "UUID", "FK → columns(id), CASCADE
          -, INDEX", "Kolom tempat tugas berada (menentukan status)"]),  
      687 -      dataRow(["created_at", "TIMESTAMP", "NOT NULL", "Waktu p
          -embuatan"]),                                                  
      688 -      dataRow(["updated_at", "TIMESTAMP", "NOT NULL", "Waktu p
          -embaruan terakhir"]),                                         
      689 -    ],                                                        
      690 -  }),                                                         
      403 +  caption("Tabel 4.18 Struktur Tabel tasks"),                 
      404 +  new Table({ width: { size: 100, type: WidthType.PERCENTAGE }
          +, rows: [                                                     
      405 +    headerRow(["Kolom","Tipe Data","Constraint","Keterangan"])
          +,                                                             
      406 +    dataRow(["id","UUID","PK","Identifikasi unik tugas"]),    
      407 +    dataRow(["title","VARCHAR","NOT NULL, max 200 kar.","Judul
          + tugas"]),                                                    
      408 +    dataRow(["description","TEXT","NULLABLE, max 2000 kar.","D
          +eskripsi tugas"]),                                            
      409 +    dataRow(["priority","ENUM(TaskPriority)","NOT NULL, DEFAUL
          +T 'MEDIUM'","Prioritas efektif (dapat dinaikkan otomatis)"]), 
      410 +    dataRow(["base_priority","ENUM(TaskPriority)","NOT NULL, D
          +EFAULT 'MEDIUM'","Prioritas yang ditetapkan pengguna"]),      
      411 +    dataRow(["position","INTEGER","NOT NULL","Urutan tampil da
          +lam kolom"]),                                                 
      412 +    dataRow(["due_date","TIMESTAMP","NULLABLE, INDEX","Tenggat
          + waktu tugas"]),                                              
      413 +    dataRow(["column_id","UUID","FK → columns(id), CASCADE, IN
          +DEX","Kolom tempat tugas berada"]),                           
      414 +    dataRow(["created_at","TIMESTAMP","NOT NULL","Waktu pembua
          +tan"]),                                                       
      415 +    dataRow(["updated_at","TIMESTAMP","NOT NULL","Waktu pembar
          +uan terakhir"]),                                              
      416 +  ]}),                                                        
      417    gap(),
      692 -                                                              
      693 -  caption("Tabel 4.20 Struktur Tabel activities"),            
      694 -  new Table({                                                 
      695 -    width: { size: 100, type: WidthType.PERCENTAGE },         
      696 -    rows: [                                                   
      697 -      headerRow(["Kolom", "Tipe Data", "Constraint", "Keterang
          -an"]),                                                        
      698 -      dataRow(["id", "UUID", "PK", "Identifikasi unik aktivita
          -s"]),                                                         
      699 -      dataRow(["action", "ENUM(ActivityAction)", "NOT NULL",  
      700 -        "Jenis aksi: TASK_CREATED, TASK_UPDATED, TASK_MOVED, T
          -ASK_DELETED, TASK_REORDERED"]),                               
      701 -      dataRow(["metadata", "JSONB", "NULLABLE",               
      702 -        "Payload fleksibel per jenis aksi. Contoh TASK_MOVED: 
          -{ fromColumnId, toColumnId, fromPosition, toPosition }"]),    
      703 -      dataRow(["board_id", "UUID", "FK → boards(id), CASCADE, 
          -INDEX", "Board tempat aktivitas terjadi"]),                   
      704 -      dataRow(["task_id", "UUID", "FK → tasks(id), SET NULL, N
          -ULLABLE, INDEX",                                              
      705 -        "Tugas yang terlibat. SET NULL jika tugas dihapus agar
          - riwayat tetap tersimpan"]),                                  
      706 -      dataRow(["created_at", "TIMESTAMP", "NOT NULL", "Waktu a
          -ktivitas dicatat"]),                                          
      707 -    ],                                                        
      708 -  }),                                                         
      418 +  caption("Tabel 4.19 Struktur Tabel activities"),            
      419 +  new Table({ width: { size: 100, type: WidthType.PERCENTAGE }
          +, rows: [                                                     
      420 +    headerRow(["Kolom","Tipe Data","Constraint","Keterangan"])
          +,                                                             
      421 +    dataRow(["id","UUID","PK","Identifikasi unik aktivitas"]),
      422 +    dataRow(["action","ENUM(ActivityAction)","NOT NULL","TASK_
          +CREATED, TASK_UPDATED, TASK_MOVED, TASK_DELETED, TASK_REORDERE
          +D"]),                                                         
      423 +    dataRow(["metadata","JSONB","NULLABLE","Payload fleksibel:
          + contoh TASK_MOVED: { fromColumnId, toColumnId, fromPosition, 
          +toPosition }"]),                                              
      424 +    dataRow(["board_id","UUID","FK → boards(id), CASCADE, INDE
          +X","Board tempat aktivitas terjadi"]),                        
      425 +    dataRow(["task_id","UUID","FK → tasks(id), SET NULL, NULLA
          +BLE, INDEX","Tugas terlibat (SET NULL agar riwayat tetap ada s
          +etelah tugas dihapus)"]),                                     
      426 +    dataRow(["created_at","TIMESTAMP","NOT NULL","Waktu aktivi
          +tas dicatat"]),                                               
      427 +  ]}),                                                        
      428    gap(),
      429  
      711 -  // ─── 4.5 ─────────────────────────────────────────────────
          -────────────────                                              
      430 +  // ── 4.5 ──────────────────────────────────────────────────
          +────────────────                                              
      431    h2("4.5 Perancangan Antarmuka"),
      713 -  p(                                                          
      714 -    "Aplikasi TaskFlow terdiri dari beberapa halaman utama yan
          -g terbagi dalam dua layout: " +                               
      715 -    "layout publik (landing page, login, register) dan layout 
          -dashboard (dashboard, boards, " +                             
      716 -    "kanban board, analytics, activities, profile). Perancanga
          -n antarmuka berikut mendeskripsikan " +                       
      717 -    "komponen utama dan tujuan dari setiap halaman inti sistem
          -."                                                            
      718 -  ),                                                          
      432 +  p("Aplikasi TaskFlow terdiri dari beberapa halaman yang terb
          +agi dalam dua layout: layout publik (landing page, login, regi
          +strasi) dan layout dashboard (dashboard, boards, kanban board,
          + analytics, activities, profile). Perancangan antarmuka beriku
          +t mendeskripsikan komponen utama dan tujuan dari halaman-halam
          +an inti sistem."),                                            
      433    gap(),
      434  
      435    h3("4.5.1 Halaman Registrasi"),
      722 -  p(                                                          
      723 -    "Halaman registrasi (/register) bertujuan menyediakan form
          -ulir bagi pengguna baru untuk " +                             
      724 -    "membuat akun pada aplikasi TaskFlow. Komponen utama halam
          -an ini meliputi: " +                                          
      725 -    "(1) kolom masukan nama tampilan, (2) kolom masukan email,
          - (3) kolom masukan kata sandi, " +                            
      726 -    "(4) kolom konfirmasi kata sandi, (5) tombol Daftar, dan (
          -6) tautan menuju halaman login. " +                           
      727 -    "Rancangan antarmuka menampilkan formulir terpusat dengan 
          -AuthCard component dan validasi " +                           
      728 -    "masukan yang ditampilkan langsung di bawah kolom yang ber
          -sangkutan. Halaman ini menggunakan " +                        
      729 -    "layout publik (public.vue) dan hanya dapat diakses oleh p
          -engguna yang belum login (middleware guest)."                 
      730 -  ),                                                          
      436 +  p("Halaman registrasi (/register) bertujuan menyediakan form
          +ulir bagi pengguna baru untuk membuat akun. Komponen utama: (1
          +) kolom nama tampilan, (2) kolom email, (3) kolom kata sandi, 
          +(4) kolom konfirmasi kata sandi, (5) tombol Daftar, dan (6) ta
          +utan ke halaman login. Rancangan menampilkan formulir terpusat
          + menggunakan AuthCard component dengan validasi langsung di ba
          +wah kolom yang bersangkutan. Halaman menggunakan layout publik
          + dan dilindungi middleware guest."),                          
      437    gap(),
      438 +  new Paragraph({ children: [new TextRun({ text: "[Gambar 4.9 
          +Rancangan Halaman Registrasi — sisipkan wireframe di sini]", f
          +ont: FONT, size: FONT_SIZE, italics: true, color: "888888" })]
          +, alignment: AlignmentType.CENTER, spacing: { before: 80, afte
          +r: 240 } }),                                                  
      439  
      733 -  placeholder("[Gambar 4.9 Rancangan Halaman Registrasi — sisi
          -pkan wireframe di sini]"),                                    
      734 -                                                              
      440    h3("4.5.2 Halaman Login"),
      736 -  p(                                                          
      737 -    "Halaman login (/login) bertujuan mengautentikasi pengguna
          - yang sudah memiliki akun. " +                                
      738 -    "Komponen utama halaman ini meliputi: (1) kolom masukan em
          -ail, (2) kolom masukan kata sandi, " +                        
      739 -    "(3) tombol Masuk, (4) tombol Login dengan Google (GoogleS
          -ignInButton component yang memulai " +                        
      740 -    "alur OAuth 2.0 melalui GET /auth/google), dan (5) tautan 
          -menuju halaman registrasi. " +                                
      741 -    "Rancangan antarmuka menampilkan dua opsi autentikasi yang
          - dipisahkan secara visual dengan " +                          
      742 -    "pembatas teks 'atau'. Halaman ini menggunakan layout publ
          -ik dan dilindungi oleh middleware guest " +                   
      743 -    "sehingga pengguna yang sudah login akan diarahkan ke /das
          -hboard."                                                      
      744 -  ),                                                          
      441 +  p("Halaman login (/login) bertujuan mengautentikasi pengguna
          +. Komponen utama: (1) kolom email, (2) kolom kata sandi, (3) t
          +ombol Masuk, (4) tombol Login dengan Google (GET /auth/google)
          +, dan (5) tautan ke halaman registrasi. Dua opsi autentikasi d
          +ipisahkan secara visual dengan pembatas 'atau'. Halaman menggu
          +nakan layout publik dan dilindungi middleware guest."),       
      442    gap(),
      443 +  new Paragraph({ children: [new TextRun({ text: "[Gambar 4.10
          + Rancangan Halaman Login — sisipkan wireframe di sini]", font:
          + FONT, size: FONT_SIZE, italics: true, color: "888888" })], al
          +ignment: AlignmentType.CENTER, spacing: { before: 80, after: 2
          +40 } }),                                                      
      444  
      747 -  placeholder("[Gambar 4.10 Rancangan Halaman Login — sisipkan
          - wireframe di sini]"),                                        
      748 -                                                              
      445    h3("4.5.3 Halaman Workspace"),
      750 -  p(                                                          
      751 -    "Halaman Workspace (/boards) bertujuan menampilkan seluruh
          - Board milik pengguna dan menyediakan " +                     
      752 -    "pengelolaan Board. Komponen utama halaman ini meliputi: (
          -1) AppSidebar yang dapat dilipat " +                          
      753 -    "(collapsible) di sisi kiri berisi navigasi ke dashboard, 
          -boards, analytics, activities, dan " +                        
      754 -    "profile, (2) header dengan tombol New board, (3) kolom pe
          -ncarian Board berdasarkan nama, " +                           
      755 -    "(4) informasi jumlah Board yang ditampilkan, (5) BoardGri
          -d berisi daftar BoardCard dengan " +                          
      756 -    "nama Board dan aksi edit/hapus, serta (6) modal CreateBoa
          -rdModal, EditBoardModal, dan " +                              
      757 -    "DeleteBoardDialog. Board diurutkan berdasarkan waktu pemb
          -aruan terbaru. Halaman ini " +                                
      758 -    "dilindungi middleware auth dan menggunakan layout dashboa
          -rd."                                                          
      759 -  ),                                                          
      446 +  p("Halaman Workspace (/boards) menampilkan seluruh Board mil
          +ik pengguna. Komponen utama: (1) AppSidebar collapsible di sis
          +i kiri (navigasi ke dashboard, boards, analytics, activities, 
          +profile), (2) header dengan tombol New board, (3) kolom pencar
          +ian Board berdasarkan nama, (4) BoardGrid berisi BoardCard den
          +gan aksi edit/hapus, serta (5) modal CreateBoardModal, EditBoa
          +rdModal, DeleteBoardDialog. Board diurutkan berdasarkan waktu 
          +pembaruan terbaru."),                                         
      447    gap(),
      448 +  new Paragraph({ children: [new TextRun({ text: "[Gambar 4.11
          + Rancangan Halaman Workspace — sisipkan wireframe di sini]", f
          +ont: FONT, size: FONT_SIZE, italics: true, color: "888888" })]
          +, alignment: AlignmentType.CENTER, spacing: { before: 80, afte
          +r: 240 } }),                                                  
      449  
      762 -  placeholder("[Gambar 4.11 Rancangan Halaman Workspace — sisi
          -pkan wireframe di sini]"),                                    
      763 -                                                              
      450    h3("4.5.4 Halaman Kanban Board"),
      765 -  p(                                                          
      766 -    "Halaman Kanban Board (/boards/:id) merupakan antarmuka ut
          -ama aplikasi yang menampilkan " +                             
      767 -    "seluruh tugas pada Board aktif secara visual. Komponen ut
          -ama halaman ini meliputi: " +                                 
      768 -    "(1) header Board dengan nama Board, jumlah kolom dan tuga
          -s, serta menu aksi (rename, delete), " +                      
      769 -    "(2) kolom-kolom status yang tersusun horizontal dan dapat
          - di-scroll secara horizontal, " +                             
      770 -    "masing-masing ditampilkan sebagai ColumnCard yang memuat 
          -TaskCard-TaskCard, " +                                        
      771 -    "(3) kartu tugas (TaskCard) berisi judul, badge prioritas,
          - dan tenggat waktu, " +                                       
      772 -    "(4) tombol tambah tugas pada setiap kolom, (5) tombol New
          - column di akhir daftar kolom " +                             
      773 -    "untuk menambah kolom baru, dan (6) ColumnFormModal untuk 
          -create/edit kolom, DeleteColumnDialog " +                     
      774 -    "untuk konfirmasi hapus kolom, serta TaskModal untuk creat
          -e/edit/delete tugas. " +                                      
      775 -    "Drag and drop menggunakan vue-draggable-plus: kolom dapat
          - di-reorder menggunakan drag handle " +                       
      776 -    "khusus, sedangkan tugas dapat dipindahkan antar kolom mau
          -pun diurutkan dalam kolom yang sama."                         
      777 -  ),                                                          
      451 +  p("Halaman Kanban Board (/boards/:id) adalah antarmuka utama
          + yang menampilkan tugas pada Board aktif. Komponen utama: (1) 
          +header Board dengan nama, jumlah kolom/tugas, dan menu aksi, (
          +2) kolom-kolom status horizontal scrollable sebagai ColumnCard
          +, (3) TaskCard berisi judul, badge prioritas, tenggat waktu, (
          +4) tombol tambah tugas per kolom, (5) tombol New column di akh
          +ir daftar, dan (6) modal TaskModal, ColumnFormModal, DeleteCol
          +umnDialog. Kolom dapat di-reorder menggunakan drag handle; tug
          +as dapat dipindah antar kolom atau diurutkan dalam kolom yang 
          +sama."),                                                      
      452    gap(),
      453 +  new Paragraph({ children: [new TextRun({ text: "[Gambar 4.12
          + Rancangan Halaman Kanban Board — sisipkan wireframe di sini]"
          +, font: FONT, size: FONT_SIZE, italics: true, color: "888888" 
          +})], alignment: AlignmentType.CENTER, spacing: { before: 80, a
          +fter: 240 } }),                                               
      454  
      780 -  placeholder("[Gambar 4.12 Rancangan Halaman Kanban Board — s
          -isipkan wireframe di sini]"),                                 
      781 -                                                              
      455    h3("4.5.5 Form Manajemen Tugas"),
      783 -  p(                                                          
      784 -    "Form manajemen tugas ditampilkan melalui TaskModal (modal
          - overlay di atas halaman Kanban Board). " +                   
      785 -    "Modal ini digunakan untuk dua tujuan: membuat tugas baru 
          -dan mengedit tugas yang sudah ada. " +                        
      786 -    "Komponen utama form ini meliputi: (1) header modal berisi
          - nama kolom target sebagai konteks, " +                       
      787 -    "(2) kolom masukan judul tugas (wajib, max 200 karakter), 
          -(3) area teks deskripsi (opsional, " +                        
      788 -    "max 2000 karakter), (4) pemilih prioritas (Low, Medium, H
          -igh) dalam bentuk AppSelect, " +                              
      789 -    "(5) pemilih tenggat waktu (opsional) berupa date-time inp
          -ut, (6) tombol Simpan dan Batal, " +                          
      790 -    "serta (7) tombol Hapus tugas (hanya muncul pada mode edit
          -). Validasi masukan ditampilkan " +                           
      791 -    "langsung di bawah kolom yang tidak memenuhi syarat. Pada 
          -mode edit, nilai awal formulir " +                            
      792 -    "diisi dari data tugas yang sedang dibuka."               
      793 -  ),                                                          
      456 +  p("Form manajemen tugas ditampilkan melalui TaskModal (overl
          +ay di atas Kanban Board). Komponen utama: (1) header modal ber
          +isi nama kolom target, (2) kolom judul (wajib, max 200 karakte
          +r), (3) area teks deskripsi (opsional, max 2000 karakter), (4)
          + pemilih prioritas (AppSelect: Low/Medium/High), (5) pemilih t
          +enggat waktu (date-time input), (6) tombol Simpan dan Batal, s
          +erta (7) tombol Hapus yang hanya muncul pada mode edit. Nilai 
          +awal formulir diisi dari data tugas yang dibuka pada mode edit
          +."),                                                          
      457    gap(),
      795 -                                                              
      796 -  placeholder("[Gambar 4.13 Rancangan Form Manajemen Tugas — s
          -isipkan wireframe di sini]"),                                 
      458 +  new Paragraph({ children: [new TextRun({ text: "[Gambar 4.13
          + Rancangan Form Manajemen Tugas — sisipkan wireframe di sini]"
          +, font: FONT, size: FONT_SIZE, italics: true, color: "888888" 
          +})], alignment: AlignmentType.CENTER, spacing: { before: 80, a
          +fter: 240 } }),                                               
      459  ];
      460  
      461  // ─── Build Document ────────────────────────────────────────
           ───────────────────
     ...
      469          run: { font: FONT, size: FONT_SIZE },
      470          paragraph: { spacing: { line: 480, lineRule: "auto" } 
           },
      471        },
      810 -      heading1: {                                             
      811 -        run: { font: FONT, size: FONT_SIZE_H1, bold: true, col
          -or: "000000" },                                               
      812 -        paragraph: { alignment: AlignmentType.CENTER },       
      813 -      },                                                      
      814 -      heading2: {                                             
      815 -        run: { font: FONT, size: FONT_SIZE_H2, bold: true, col
          -or: "000000" },                                               
      816 -        paragraph: { alignment: AlignmentType.LEFT },         
      817 -      },                                                      
      818 -      heading3: {                                             
      819 -        run: { font: FONT, size: FONT_SIZE_H3, bold: true, col
          -or: "000000" },                                               
      820 -        paragraph: { alignment: AlignmentType.LEFT },         
      821 -      },                                                      
      472 +      heading1: { run: { font: FONT, size: FONT_SIZE_H1, bold:
          + true, color: "000000" }, paragraph: { alignment: AlignmentTyp
          +e.CENTER } },                                                 
      473 +      heading2: { run: { font: FONT, size: FONT_SIZE_H2, bold:
          + true, color: "000000" }, paragraph: { alignment: AlignmentTyp
          +e.LEFT } },                                                   
      474 +      heading3: { run: { font: FONT, size: FONT_SIZE, bold: tr
          +ue, color: "000000" }, paragraph: { alignment: AlignmentType.L
          +EFT } },                                                      
      475      },
      476    },
      824 -  sections: [                                                 
      825 -    {                                                         
      826 -      properties: {                                           
      827 -        page: {                                               
      828 -          margin: {                                           
      829 -            top: convertInchesToTwip(1),                      
      830 -            right: convertInchesToTwip(1),                    
      831 -            bottom: convertInchesToTwip(1),                   
      832 -            left: convertInchesToTwip(1.5),                   
      833 -          },                                                  
      477 +  sections: [{                                                
      478 +    properties: {                                             
      479 +      page: {                                                 
      480 +        margin: {                                             
      481 +          top: convertInchesToTwip(1),                        
      482 +          right: convertInchesToTwip(1),                      
      483 +          bottom: convertInchesToTwip(1),                     
      484 +          left: convertInchesToTwip(1.5),                     
      485          },
      486        },
      836 -      children,                                               
      487      },
      838 -  ],                                                          
      488 +    children,                                                 
      489 +  }],                                                         
      490  });
      491  
      492  const OUTPUT_DIR = "/home/arief/Projects/kanban_task_tracking_
           app/.docs";
      493  const docxPath = `${OUTPUT_DIR}/BAB_IV_Analisis_dan_Perancanga
           n_Sistem.docx`;
      843 -                                                              
      494  const buffer = await Packer.toBuffer(doc);
      495  writeFileSync(docxPath, buffer);
      496  console.log(`✓ DOCX saved → ${docxPath}`);
  ⎿  Referenced file 
     ../../../../tmp/claude-1000/-home-arief-Projects-kanban-task-tracking-app/a
     e5c07b0-1ce8-47bd-a7f1-f7e3ec3f531c/scratchpad/docgen/generate.mjs
  ⎿  Referenced file 
     ../../../../tmp/claude-1000/-home-arief-Projects-kanban-task-tracking-app/a
     e5c07b0-1ce8-47bd-a7f1-f7e3ec3f531c/scratchpad/docgen/diagrams.mjs
  ⎿  Referenced file 
     ../../../../tmp/claude-1000/-home-arief-Projects-kanban-task-tracking-app/a
     e5c07b0-1ce8-47bd-a7f1-f7e3ec3f531c/scratchpad/docgen/generate-pdf.mjs
  ⎿  Read .docs/report-structures.md (172 lines)
  ⎿  Read .docs/terminology.md (35 lines)

● Sekarang update PDF generator:

● Write(/tmp/claude-1000/-home-arief-Projects-kanban-task-tracking-app/ae5c07b0-
       1ce8-47bd-a7f1-f7e3ec3f531c/scratchpad/docgen/generate-pdf.mjs)
  ⎿  Error writing file

  Read 1 file (ctrl+o to expand)

● Write(/tmp/claude-1000/-home-arief-Projects-kanban-task-tracking-app/ae5c07b0-
       1ce8-47bd-a7f1-f7e3ec3f531c/scratchpad/docgen/generate-pdf.mjs)
  ⎿  Added 358 lines, removed 496 lines
        1  import PDFDocument from "pdfkit";
        2  import { createWriteStream } from "fs";
        3 +import { resolve } from "path";                               
        4  
        4 -const OUTPUT =                                                
        5 -  "/home/arief/Projects/kanban_task_tracking_app/.docs/BAB_IV_
          -Analisis_dan_Perancangan_Sistem.pdf";                         
        5 +const FONT_REG   = "Times-Roman";                             
        6 +const FONT_BOLD  = "Times-Bold";                              
        7 +const FONT_ITAL  = "Times-Italic";                            
        8 +const SIZE_BODY  = 12;                                        
        9 +const SIZE_H1    = 16;                                        
       10 +const SIZE_H2    = 14;                                        
       11 +const SIZE_H3    = 12;                                        
       12 +const GRAY       = "#444444";                                 
       13 +const BLACK      = "#000000";                                 
       14 +const TH_FILL    = "#DDDDDD";                                 
       15  
       16 +const MARGIN_L   = 108;                                       
       17 +const MARGIN_R   = 72;                                        
       18 +const MARGIN_T   = 72;                                        
       19 +const MARGIN_B   = 72;                                        
       20 +                                                              
       21 +const DIAG = resolve(import.meta.dirname, "diagrams");        
       22 +const OUTPUT_DIR = "/home/arief/Projects/kanban_task_tracking_
          +app/.docs";                                                   
       23 +                                                              
       24 +const IMG_META = {                                            
       25 +  uc_diagram:           { w: 656,  h: 2421 },                 
       26 +  activity_registrasi:  { w: 697,  h: 1761 },                 
       27 +  activity_login:       { w: 1168, h: 1707 },                 
       28 +  activity_workspace:   { w: 1520, h: 1082 },                 
       29 +  activity_tugas:       { w: 1960, h: 1634 },                 
       30 +  activity_move:        { w: 800,  h: 1706 },                 
       31 +  activity_reorder:     { w: 523,  h: 1497 },                 
       32 +  class_diagram:        { w: 580,  h: 2088 },                 
       33 +  erd:                  { w: 1047, h: 2259 },                 
       34 +};                                                            
       35 +                                                              
       36 +const pdfPath = `${OUTPUT_DIR}/BAB_IV_Analisis_dan_Perancangan
          +_Sistem.pdf`;                                                 
       37  const doc = new PDFDocument({
       38    size: "A4",
        9 -  margins: { top: 72, bottom: 72, left: 108, right: 72 },     
       10 -  info: {                                                     
       11 -    Title: "BAB IV Analisis dan Perancangan Sistem — TaskFlow"
          -,                                                             
       12 -    Author: "Laporan Proyek Penelitian",                      
       13 -  },                                                          
       39 +  margins: { top: MARGIN_T, bottom: MARGIN_B, left: MARGIN_L, 
          +right: MARGIN_R },                                            
       40 +  info: { Title: "BAB IV Analisis dan Perancangan Sistem", Aut
          +hor: "TaskFlow" },                                            
       41  });
       42 +doc.pipe(createWriteStream(pdfPath));                         
       43  
       16 -const stream = createWriteStream(OUTPUT);                     
       17 -doc.pipe(stream);                                             
       44 +const PAGE_W    = doc.page.width;                             
       45 +const PAGE_H    = doc.page.height;                            
       46 +const CONTENT_W = PAGE_W - MARGIN_L - MARGIN_R;               
       47  
       19 -const FONT_R = "Times-Roman";                                 
       20 -const FONT_B = "Times-Bold";                                  
       21 -const FONT_I = "Times-Italic";                                
       22 -const SZ = 12;                                                
       23 -const SZ_H1 = 14;                                             
       24 -const SZ_H2 = 13;                                             
       25 -const LINE = 8;                                               
       26 -const PAGE_W = doc.page.width - doc.page.margins.left - doc.pa
          -ge.margins.right;                                             
       48 +function curY() { return doc.y; }                             
       49 +function sp(pts = 8) { doc.moveDown(pts / 12); }              
       50  
       28 -// ─── Helpers ───────────────────────────────────────────────
          -──────────────────                                            
       29 -                                                              
       51  function h1(text) {
       31 -  doc.font(FONT_B).fontSize(SZ_H1).text(text, { align: "center
          -", lineGap: LINE });                                          
       32 -  doc.moveDown(0.4);                                          
       52 +  sp(16);                                                     
       53 +  doc.font(FONT_BOLD).fontSize(SIZE_H1).fillColor(BLACK).text(
          +text, { align: "center" });                                   
       54 +  sp(8);                                                      
       55  }
       56  function h2(text) {
       35 -  doc.moveDown(0.8);                                          
       36 -  doc.font(FONT_B).fontSize(SZ_H2).text(text, { lineGap: LINE 
          -});                                                           
       37 -  doc.moveDown(0.3);                                          
       57 +  sp(12);                                                     
       58 +  doc.font(FONT_BOLD).fontSize(SIZE_H2).fillColor(BLACK).text(
          +text, { align: "left" });                                     
       59 +  sp(4);                                                      
       60  }
       61  function h3(text) {
       40 -  doc.moveDown(0.6);                                          
       41 -  doc.font(FONT_B).fontSize(SZ).text(text, { lineGap: LINE });
       42 -  doc.moveDown(0.3);                                          
       62 +  sp(10);                                                     
       63 +  doc.font(FONT_BOLD).fontSize(SIZE_H3).fillColor(BLACK).text(
          +text, { align: "left" });                                     
       64 +  sp(4);                                                      
       65  }
       44 -function para(text, italic = false) {                         
       45 -  doc.font(italic ? FONT_I : FONT_R).fontSize(SZ).fillColor("b
          -lack")                                                        
       46 -    .text(text, { align: "justify", indent: 28, lineGap: LINE 
          -});                                                           
       47 -  doc.moveDown(0.4);                                          
       66 +function para(text) {                                         
       67 +  doc.font(FONT_REG).fontSize(SIZE_BODY).fillColor(BLACK);    
       68 +  doc.text(text, { align: "justify", indent: 36, lineGap: 4 })
          +;                                                             
       69 +  sp(4);                                                      
       70  }
       71  function caption(text) {
       50 -  doc.moveDown(0.3);                                          
       51 -  doc.font(FONT_B).fontSize(SZ).text(text, { align: "center", 
          -lineGap: LINE });                                             
       52 -  doc.moveDown(0.3);                                          
       72 +  sp(4);                                                      
       73 +  doc.font(FONT_BOLD).fontSize(SIZE_BODY).fillColor(BLACK).tex
          +t(text, { align: "center" });                                 
       74 +  sp(2);                                                      
       75  }
       54 -function placeholder(text) {                                  
       55 -  doc.moveDown(0.2);                                          
       56 -  doc.font(FONT_I).fontSize(SZ).fillColor("#888888").text(text
          -, { align: "center" });                                       
       57 -  doc.fillColor("black").moveDown(0.5);                       
       76 +function figCaption(text) {                                   
       77 +  doc.font(FONT_ITAL).fontSize(SIZE_BODY - 1).fillColor(GRAY).
          +text(text, { align: "center" });                              
       78 +  sp(8);                                                      
       79  }
       80 +function italicNote(text) {                                   
       81 +  doc.font(FONT_ITAL).fontSize(SIZE_BODY - 1).fillColor(GRAY).
          +text(text, { align: "center" });                              
       82 +  sp(8);                                                      
       83 +}                                                             
       84  
       60 -// ─── Table builder ─────────────────────────────────────────
          -───────────────────                                           
       85 +function imageBlock(key, label) {                             
       86 +  const meta = IMG_META[key];                                 
       87 +  // convert from 150dpi pixels to points (72pt/in)           
       88 +  const pxToPt = 72 / 150;                                    
       89 +  let dispW = meta.w * pxToPt;                                
       90 +  let dispH = meta.h * pxToPt;                                
       91 +  if (dispW > CONTENT_W) {                                    
       92 +    const s = CONTENT_W / dispW;                              
       93 +    dispW = CONTENT_W;                                        
       94 +    dispH = dispH * s;                                        
       95 +  }                                                           
       96 +  sp(4);                                                      
       97 +  const imgX = MARGIN_L + (CONTENT_W - dispW) / 2;            
       98 +  // if remaining space on page is too small, add new page    
       99 +  if (curY() + Math.min(dispH, PAGE_H - MARGIN_T - MARGIN_B) +
          + 30 > PAGE_H - MARGIN_B) {                                    
      100 +    doc.addPage();                                            
      101 +    doc.y = MARGIN_T;                                         
      102 +  }                                                           
      103 +  doc.image(`${DIAG}/${key}.png`, imgX, curY(), { width: dispW
          + });                                                          
      104 +  doc.y = curY() + dispH;                                     
      105 +  sp(4);                                                      
      106 +  figCaption(label);                                          
      107 +}                                                             
      108  
       62 -function drawTable(headers, rows, colPct) {                   
       63 -  const widths = colPct.map((p) => (p / 100) * PAGE_W);       
       64 -  const PAD = 5;                                              
       65 -  const FS = 10;                                              
      109 +function table(headers, rows, colWidths) {                    
      110 +  const total = colWidths.reduce((a, b) => a + b, 0);         
      111 +  const scale = CONTENT_W / total;                            
      112 +  const widths = colWidths.map(w => w * scale);               
      113 +  const pad = 4;                                              
      114 +  const fs  = SIZE_BODY - 1;                                  
      115  
       67 -  function drawRow(cells, isHeader) {                         
       68 -    const font = isHeader ? FONT_B : FONT_R;                  
       69 -    const fill = isHeader ? "#DDDDDD" : "white";              
      116 +  function rowHeight(cells) {                                 
      117 +    return Math.max(...cells.map((c, i) =>                    
      118 +      doc.heightOfString(String(c), { width: widths[i] - pad *
          + 2, fontSize: fs, lineGap: 2 })                               
      119 +      + pad * 2                                               
      120 +    ), 16);                                                   
      121 +  }                                                           
      122  
       71 -    let maxH = 0;                                             
       72 -    cells.forEach((t, i) => {                                 
       73 -      const h =                                               
       74 -        doc.font(font).fontSize(FS).heightOfString(String(t), 
          -{ width: widths[i] - PAD * 2 }) +                             
       75 -        PAD * 2;                                              
       76 -      if (h > maxH) maxH = h;                                 
      123 +  function drawRow(cells, isHeader) {                         
      124 +    const rh = rowHeight(cells);                              
      125 +    if (curY() + rh > PAGE_H - MARGIN_B) {                    
      126 +      doc.addPage();                                          
      127 +      doc.y = MARGIN_T;                                       
      128 +    }                                                         
      129 +    let x = MARGIN_L;                                         
      130 +    const y = curY();                                         
      131 +    cells.forEach((text, i) => {                              
      132 +      const w = widths[i];                                    
      133 +      if (isHeader) doc.rect(x, y, w, rh).fill(TH_FILL);      
      134 +      doc.rect(x, y, w, rh).stroke();                         
      135 +      doc.font(isHeader ? FONT_BOLD : FONT_REG)               
      136 +         .fontSize(fs).fillColor(BLACK)                       
      137 +         .text(String(text), x + pad, y + pad, { width: w - pa
          +d * 2, lineGap: 2 });                                         
      138 +      x += w;                                                 
      139      });
       78 -                                                              
       79 -    if (doc.y + maxH > doc.page.height - doc.page.margins.bott
          -om) doc.addPage();                                            
       80 -                                                              
       81 -    const y0 = doc.y;                                         
       82 -    let x = doc.page.margins.left;                            
       83 -                                                              
       84 -    cells.forEach((t, i) => {                                 
       85 -      doc.rect(x, y0, widths[i], maxH).fill(fill).stroke();   
       86 -      doc.font(font).fontSize(FS).fillColor("black")          
       87 -        .text(String(t), x + PAD, y0 + PAD, { width: widths[i]
          - - PAD * 2, lineGap: 3 });                                    
       88 -      x += widths[i];                                         
       89 -    });                                                       
       90 -    doc.y = y0 + maxH;                                        
      140 +    doc.y = y + rh;                                           
      141    }
      142  
      143    drawRow(headers, true);
       94 -  rows.forEach((r) => drawRow(r, false));                     
       95 -  doc.moveDown(0.5);                                          
      144 +  rows.forEach(r => drawRow(r, false));                       
      145 +  sp(4);                                                      
      146  }
      147  
       98 -// ═══════════════════════════════════════════════════════════
          -════════════════════                                          
       99 -// CONTENT                                                    
      100 -// ═══════════════════════════════════════════════════════════
          -════════════════════                                          
      148 +// ─── BAB IV ────────────────────────────────────────────────
          +──────────────────                                            
      149  
      150  h1("BAB IV");
      151  h1("ANALISIS DAN PERANCANGAN SISTEM");
      104 -doc.moveDown(0.8);                                            
      152  
      106 -// ── 4.1 ────────────────────────────────────────────────────
          -──────────────────                                            
      153  h2("4.1 Analisis Sistem");
      108 -para(                                                         
      109 -  "Sistem yang dikembangkan dalam penelitian ini adalah aplika
          -si tracking tugas perkuliahan berbasis web dengan nama TaskFlo
          -w. " +                                                        
      110 -  "Aplikasi ini dirancang untuk membantu mahasiswa dalam meman
          -tau dan mengelola tugas perkuliahan secara mandiri melalui " +
      111 -  "representasi visual Kanban Board. Pengguna dapat mengelompo
          -kkan tugas berdasarkan mata kuliah atau kebutuhan tertentu " +
      112 -  "melalui fitur Board (Workspace), lalu memantau status setia
          -p tugas melalui kolom-kolom status pada Kanban Board. " +     
      113 -  "Aplikasi dibangun dengan arsitektur client-server, di mana 
          -backend NestJS menyediakan REST API dan frontend Nuxt 4 " +   
      114 -  "mengonsumsinya melalui komunikasi HTTP terautentikasi."    
      115 -);                                                            
      116 -para(                                                         
      117 -  "Permasalahan utama yang melatarbelakangi pengembangan siste
          -m ini adalah kesulitan yang dihadapi oleh mahasiswa aktif " + 
      118 -  "bekerja atau magang dalam memantau status pengerjaan tugas 
          -perkuliahan. Kondisi tersebut disebabkan oleh padatnya jadwal 
          -" +                                                           
      119 -  "di luar kelas sehingga menimbulkan kecenderungan menunda pe
          -kerjaan (prokrastinasi) akibat tidak adanya alat bantu yang " 
          -+                                                             
      120 -  "secara visual menampilkan daftar tugas yang telah, sedang, 
          -maupun belum dikerjakan."                                     
      121 -);                                                            
      122 -para(                                                         
      123 -  "Tujuan utama sistem ini adalah menyediakan antarmuka Kanban
          - Board yang mudah digunakan, memungkinkan mahasiswa untuk " + 
      124 -  "mencatat tugas perkuliahan ke dalam Board yang dikelompokka
          -n sesuai mata kuliah, memantau progres melalui perpindahan " +
      125 -  "status tugas antar kolom, serta memperoleh gambaran analiti
          -k mengenai pola penyelesaian tugas."                          
      126 -);                                                            
      154 +para("Sistem yang dikembangkan dalam penelitian ini adalah apl
          +ikasi tracking tugas perkuliahan berbasis web dengan nama Task
          +Flow. Aplikasi ini dirancang untuk membantu mahasiswa dalam me
          +mantau dan mengelola tugas perkuliahan secara mandiri melalui 
          +representasi visual Kanban Board. Pengguna dapat mengelompokka
          +n tugas berdasarkan mata kuliah atau kebutuhan tertentu melalu
          +i fitur Board (Workspace), lalu memantau status setiap tugas m
          +elalui kolom-kolom status pada Kanban Board. Aplikasi dibangun
          + dengan arsitektur client-server, di mana backend NestJS menye
          +diakan REST API dan frontend Nuxt 4 mengonsumsinya melalui kom
          +unikasi HTTP terautentikasi.");                               
      155 +para("Permasalahan utama yang melatarbelakangi pengembangan si
          +stem ini adalah kesulitan yang dihadapi oleh mahasiswa aktif b
          +ekerja atau magang dalam memantau status pengerjaan tugas perk
          +uliahan. Kondisi tersebut disebabkan oleh padatnya jadwal di l
          +uar kelas sehingga menimbulkan kecenderungan menunda pekerjaan
          + (prokrastinasi) akibat tidak adanya alat bantu yang secara vi
          +sual menampilkan daftar tugas yang telah, sedang, maupun belum
          + dikerjakan.");                                               
      156 +para("Tujuan utama sistem ini adalah menyediakan antarmuka Kan
          +ban Board yang mudah digunakan, memungkinkan mahasiswa untuk m
          +encatat tugas perkuliahan ke dalam Board yang dikelompokkan se
          +suai mata kuliah, memantau progres melalui perpindahan status 
          +tugas antar kolom, serta memperoleh gambaran analitik mengenai
          + pola penyelesaian tugas.");                                  
      157  
      128 -// ── 4.2 ────────────────────────────────────────────────────
          -──────────────────                                            
      158  h2("4.2 Analisis Kebutuhan Sistem");
      159  h3("4.2.1 Kebutuhan Fungsional");
      131 -para(                                                         
      132 -  "Kebutuhan fungsional mendefinisikan seluruh layanan, perila
          -ku, dan kemampuan yang wajib disediakan oleh sistem kepada " +
      133 -  "pengguna. Berdasarkan analisis source code yang dikembangka
          -n, kebutuhan fungsional sistem TaskFlow adalah sebagai berikut
          -."                                                            
      134 -);                                                            
      160 +para("Kebutuhan fungsional mendefinisikan seluruh layanan, per
          +ilaku, dan kemampuan yang wajib disediakan oleh sistem kepada 
          +pengguna. Berdasarkan analisis source code yang dikembangkan, 
          +kebutuhan fungsional sistem TaskFlow adalah sebagai berikut.")
          +;                                                             
      161  caption("Tabel 4.1 Kebutuhan Fungsional Sistem");
      136 -drawTable(                                                    
      137 -  ["Kode", "Fitur", "Deskripsi"],                             
      162 +table(                                                        
      163 +  ["Kode","Fitur","Deskripsi"],                               
      164    [
      139 -    ["F01", "Registrasi Akun",                                
      140 -      "Pengguna dapat membuat akun baru menggunakan email dan 
          -kata sandi. Sistem mengenkripsi kata sandi menggunakan bcrypt 
          -sebelum disimpan."],                                          
      141 -    ["F02", "Login",                                          
      142 -      "Pengguna dapat masuk menggunakan email/kata sandi atau 
          -akun Google (OAuth 2.0). Sistem menerbitkan access token (JWT,
          - 15 menit) dan refresh token (7 hari) sebagai cookie HTTP-only
          -."],                                                          
      143 -    ["F03", "Logout",                                         
      144 -      "Pengguna dapat mengakhiri sesi aktif. Sistem mencabut r
          -efresh token dari basis data dan menghapus cookie."],         
      145 -    ["F04", "Manajemen Board",                                
      146 -      "Pengguna dapat membuat, mengubah nama, menghapus, dan m
          -encari Board. Saat Board dibuat, sistem otomatis membuat tiga 
          -kolom default: Todo, Doing, Done."],                          
      147 -    ["F05", "Manajemen Kolom",                                
      148 -      "Pengguna dapat menambah, mengubah, menghapus, dan mengu
          -rutkan ulang kolom pada Board melalui drag and drop."],       
      149 -    ["F06", "Manajemen Tugas",                                
      150 -      "Pengguna dapat membuat, melihat, memperbarui, dan mengh
          -apus tugas (CRUD). Sistem menerapkan eskalasi prioritas otomat
          -is pada tugas yang mendekati tenggat waktu."],                
      151 -    ["F07", "Kanban Board",                                   
      152 -      "Sistem menampilkan tugas dalam kolom-kolom status yang 
          -dapat dikustomisasi jumlah dan urutannya."],                  
      153 -    ["F08", "Perpindahan Status Tugas",                       
      154 -      "Pengguna dapat memindahkan tugas ke kolom lain (TASK_MO
          -VED) atau mengurutkan ulang dalam kolom yang sama (TASK_REORDE
          -RED) melalui drag and drop."],                                
      155 -    ["F09", "Monitoring Status Tugas",                        
      156 -      "Pengguna dapat melihat status tugas berdasarkan posisi 
          -kartu pada kolom Kanban Board."],                             
      157 -    ["F10", "Dashboard Analitik",                             
      158 -      "Sistem menyediakan statistik ringkasan, grafik tren pen
          -yelesaian harian, dan distribusi tugas berdasarkan prioritas, 
          -dapat difilter per Board dan rentang waktu."],                
      159 -    ["F11", "Riwayat Aktivitas",                              
      160 -      "Sistem mencatat seluruh aksi tugas (created, updated, m
          -oved, reordered, deleted). Pengguna dapat melihat timeline, he
          -atmap 8 minggu, streak, dan distribusi aksi."],               
      161 -    ["F12", "Manajemen Profil",                               
      162 -      "Pengguna dapat memperbarui nama tampilan dan mengubah k
          -ata sandi. Akun Google OAuth tidak dapat mengubah kata sandi."
          -],                                                            
      165 +    ["F01","Registrasi Akun","Pengguna dapat membuat akun baru
          + menggunakan email dan kata sandi. Sistem mengenkripsi kata sa
          +ndi menggunakan bcrypt sebelum disimpan."],                   
      166 +    ["F02","Login","Pengguna dapat masuk menggunakan email/kat
          +a sandi atau akun Google (OAuth 2.0). Sistem menerbitkan acces
          +s token (JWT, 15 mnt) dan refresh token (7 hari) sebagai cooki
          +e HTTP-only."],                                               
      167 +    ["F03","Logout","Pengguna dapat mengakhiri sesi aktif. Sis
          +tem mencabut refresh token dari basis data dan menghapus cooki
          +e."],                                                         
      168 +    ["F04","Manajemen Board","Pengguna dapat membuat, mengubah
          + nama, menghapus, dan mencari Board. Saat Board dibuat, sistem
          + otomatis membuat tiga kolom default: Todo, Doing, Done."],   
      169 +    ["F05","Manajemen Kolom","Pengguna dapat menambah, menguba
          +h, menghapus, dan mengurutkan ulang kolom melalui drag and dro
          +p."],                                                         
      170 +    ["F06","Manajemen Tugas","Pengguna dapat membuat, melihat,
          + memperbarui, dan menghapus tugas (CRUD). Sistem menerapkan es
          +kalasi prioritas otomatis."],                                 
      171 +    ["F07","Kanban Board","Sistem menampilkan tugas dalam kolo
          +m-kolom status yang dapat dikustomisasi jumlah dan urutannya."
          +],                                                            
      172 +    ["F08","Perpindahan Status Tugas","Pengguna dapat memindah
          +kan tugas ke kolom lain (TASK_MOVED) atau mengurutkan ulang da
          +lam kolom yang sama (TASK_REORDERED) melalui drag and drop."],
      173 +    ["F09","Monitoring Status Tugas","Pengguna dapat melihat s
          +tatus tugas berdasarkan posisi kartu pada kolom Kanban Board."
          +],                                                            
      174 +    ["F10","Dashboard Analitik","Sistem menyediakan statistik 
          +ringkasan, grafik tren penyelesaian harian, dan distribusi tug
          +as berdasarkan prioritas."],                                  
      175 +    ["F11","Riwayat Aktivitas","Sistem mencatat seluruh aksi t
          +ugas. Pengguna dapat melihat timeline, heatmap 8 minggu, strea
          +k, dan distribusi aksi."],                                    
      176 +    ["F12","Manajemen Profil","Pengguna dapat memperbarui nama
          + tampilan dan mengubah kata sandi (akun lokal)."],            
      177    ],
      164 -  [9, 20, 71]                                                 
      178 +  [40, 100, 290]                                              
      179  );
      180  
      181  h3("4.2.2 Kebutuhan Non-Fungsional");
      168 -para(                                                         
      169 -  "Kebutuhan non-fungsional mendefinisikan batasan dan kriteri
          -a kualitas yang harus dipenuhi oleh sistem di luar fungsi spes
          -ifiknya."                                                     
      170 -);                                                            
      182 +para("Kebutuhan non-fungsional mendefinisikan batasan dan krit
          +eria kualitas yang harus dipenuhi oleh sistem di luar fungsi s
          +pesifiknya.");                                                
      183  caption("Tabel 4.2 Kebutuhan Non-Fungsional Sistem");
      172 -drawTable(                                                    
      173 -  ["No", "Aspek", "Deskripsi"],                               
      184 +table(                                                        
      185 +  ["No","Aspek","Deskripsi"],                                 
      186    [
      175 -    ["1", "Keamanan",                                         
      176 -      "Seluruh endpoint API dilindungi JwtAuthGuard. Token dis
          -impan dalam cookie HTTP-only. Refresh token rotation diterapka
          -n pada setiap penggunaan."],                                  
      177 -    ["2", "Usability",                                        
      178 -      "Antarmuka responsif berbasis Tailwind CSS mendukung mod
          -e terang/gelap. Drag and drop intuitif melalui vue-draggable-p
          -lus."],                                                       
      179 -    ["3", "Reliability",                                      
      180 -      "Operasi multi-perubahan (buat tugas, pindah tugas, urut
          -kan ulang) menggunakan transaksi Prisma ($transaction) untuk k
          -onsistensi data."],                                           
      181 -    ["4", "Maintainability",                                  
      182 -      "Backend menggunakan arsitektur berlapis NestJS (module 
          -→ controller → service) dengan tujuh modul terpisah yang berta
          -nggung jawab pada domain masing-masing."],                    
      183 -    ["5", "Kompatibilitas",                                   
      184 -      "Aplikasi web dapat diakses melalui peramban modern tanp
          -a instalasi tambahan."],                                      
      185 -    ["6", "Performance",                                      
      186 -      "Optimistic UI update pada drag and drop memperbarui tam
          -pilan langsung tanpa menunggu server. Refetch otomatis dilakuk
          -an jika server mengembalikan error."],                        
      187 +    ["1","Keamanan","Seluruh endpoint API dilindungi JwtAuthGu
          +ard. Token disimpan dalam cookie HTTP-only. Refresh token rota
          +tion diterapkan pada setiap penggunaan."],                    
      188 +    ["2","Usability","Antarmuka responsif berbasis Tailwind CS
          +S mendukung mode terang/gelap. Drag and drop intuitif melalui 
          +vue-draggable-plus."],                                        
      189 +    ["3","Reliability","Operasi multi-perubahan menggunakan tr
          +ansaksi Prisma ($transaction) untuk konsistensi data."],      
      190 +    ["4","Maintainability","Backend menggunakan arsitektur ber
          +lapis NestJS (module → controller → service) dengan tujuh modu
          +l terpisah."],                                                
      191 +    ["5","Kompatibilitas","Aplikasi web dapat diakses melalui 
          +peramban modern tanpa instalasi tambahan."],                  
      192 +    ["6","Performance","Optimistic UI update pada drag and dro
          +p. Refetch otomatis dilakukan jika server mengembalikan error.
          +"],                                                           
      193    ],
      188 -  [8, 22, 70]                                                 
      194 +  [30, 90, 310]                                               
      195  );
      196  
      191 -// ── 4.3 ────────────────────────────────────────────────────
          -──────────────────                                            
      197  h2("4.3 Perancangan Sistem");
      198  h3("4.3.1 Use Case Diagram");
      194 -para(                                                         
      195 -  "Use case diagram menggambarkan interaksi antara aktor dan s
          -istem. Pada sistem TaskFlow terdapat satu aktor utama, " +    
      196 -  "yaitu Pengguna (mahasiswa yang telah terdaftar dan terauten
          -tikasi)."                                                     
      197 -);                                                            
      199 +para("Use case diagram menggambarkan interaksi antara aktor da
          +n sistem. Pada sistem TaskFlow terdapat satu aktor utama, yait
          +u Pengguna (mahasiswa yang telah terdaftar dan terautentikasi)
          +.");                                                          
      200  caption("Tabel 4.3 Deskripsi Aktor");
      199 -drawTable(                                                    
      200 -  ["Aktor", "Deskripsi"],                                     
      201 -  [["Pengguna", "Mahasiswa yang menggunakan aplikasi TaskFlow 
          -untuk mengelola dan memantau tugas perkuliahan. Melakukan selu
          -ruh interaksi dari registrasi hingga pemantauan analitik."]], 
      202 -  [20, 80]                                                    
      203 -);                                                            
      201 +table(["Aktor","Deskripsi"],[["Pengguna","Mahasiswa yang mengg
          +unakan aplikasi TaskFlow untuk mengelola dan memantau tugas pe
          +rkuliahan. Melakukan seluruh interaksi dari registrasi hingga 
          +pemantauan analitik."]],[80,350]);                            
      202  caption("Tabel 4.4 Deskripsi Use Case");
      205 -drawTable(                                                    
      206 -  ["Kode UC", "Nama Use Case", "Deskripsi", "Prasyarat"],     
      203 +table(                                                        
      204 +  ["Kode UC","Nama Use Case","Deskripsi","Prasyarat"],        
      205    [
      208 -    ["UC-01", "Registrasi", "Membuat akun baru dengan email, n
          -ama, dan kata sandi.", "Belum memiliki akun"],                
      209 -    ["UC-02", "Login Email", "Masuk dengan email dan kata sand
          -i.", "Memiliki akun lokal"],                                  
      210 -    ["UC-03", "Login Google", "Masuk melalui Google OAuth 2.0.
          -", "Memiliki akun Google"],                                   
      211 -    ["UC-04", "Refresh Token", "Memperbarui access token mengg
          -unakan refresh token.", "Refresh token valid"],               
      212 -    ["UC-05", "Logout", "Mengakhiri sesi dan menghapus cookie.
          -", "Sudah login"],                                            
      213 -    ["UC-06", "Membuat Board", "Membuat Board baru; sistem oto
          -matis buat 3 kolom default.", "Sudah login"],                 
      214 -    ["UC-07", "Melihat Daftar Board", "Melihat semua Board, da
          -pat dicari berdasarkan nama.", "Sudah login"],                
      215 -    ["UC-08", "Membuka Board", "Membuka Board dan melihat Kanb
          -an Board.", "Sudah login, memiliki Board"],                   
      216 -    ["UC-09", "Mengubah Nama Board", "Mengubah nama Board akti
          -f.", "Sudah login, memiliki Board"],                          
      217 -    ["UC-10", "Menghapus Board", "Menghapus Board + cascade de
          -lete semua kolom dan tugas.", "Sudah login, memiliki Board"], 
      218 -    ["UC-11", "Menambah Kolom", "Menambah kolom baru dengan na
          -ma dan tipe status.", "Sudah login, berada pada Board"],      
      219 -    ["UC-12", "Mengubah Kolom", "Mengubah nama dan tipe kolom.
          -", "Sudah login, memiliki kolom"],                            
      220 -    ["UC-13", "Menghapus Kolom", "Menghapus kolom + cascade de
          -lete tugasnya.", "Sudah login, memiliki kolom"],              
      221 -    ["UC-14", "Mengurutkan Ulang Kolom", "Mengubah urutan kolo
          -m via drag and drop.", "Sudah login, ≥2 kolom"],              
      222 -    ["UC-15", "Membuat Tugas", "Membuat tugas (title, descript
          -ion, priority, dueDate) pada kolom.", "Sudah login, berada pad
          -a Board"],                                                    
      223 -    ["UC-16", "Melihat Detail Tugas", "Membuka modal detail tu
          -gas.", "Sudah login, memiliki tugas"],                        
      224 -    ["UC-17", "Mengubah Tugas", "Memperbarui tugas; sistem hit
          -ung ulang prioritas efektif.", "Sudah login, memiliki tugas"],
      225 -    ["UC-18", "Menghapus Tugas", "Menghapus tugas dari Board."
          -, "Sudah login, memiliki tugas"],                             
      226 -    ["UC-19", "Memindahkan Tugas Antar Kolom", "Drag and drop 
          -ke kolom berbeda (POST /tasks/:id/move).", "Sudah login, memil
          -iki tugas"],                                                  
      227 -    ["UC-20", "Mengurutkan Ulang Tugas", "Drag and drop dalam 
          -kolom sama (POST /tasks/:id/reorder).", "Sudah login, memiliki
          - tugas"],                                                     
      228 -    ["UC-21", "Memantau Status Tugas", "Melihat status tugas d
          -ari posisi kartu pada kolom.", "Sudah login, berada pada Board
          -"],                                                           
      229 -    ["UC-22", "Melihat Dashboard", "Melihat statistik ringkasa
          -n, tren, dan distribusi prioritas.", "Sudah login"],          
      230 -    ["UC-23", "Melihat Analitik", "Analitik detail, dapat difi
          -lter per Board dan rentang waktu.", "Sudah login"],           
      231 -    ["UC-24", "Melihat Riwayat Aktivitas", "Timeline aktivitas
          -, heatmap 8 minggu, streak, distribusi aksi.", "Sudah login"],
      232 -    ["UC-25", "Memperbarui Profil", "Mengubah nama tampilan.",
          - "Sudah login"],                                              
      233 -    ["UC-26", "Mengubah Kata Sandi", "Mengubah kata sandi akun
          - lokal.", "Sudah login (akun lokal)"],                        
      206 +    ["UC-01","Registrasi","Membuat akun baru dengan email, nam
          +a, dan kata sandi.","Belum memiliki akun"],                   
      207 +    ["UC-02","Login Email","Masuk dengan email dan kata sandi.
          +","Memiliki akun lokal"],                                     
      208 +    ["UC-03","Login Google","Masuk melalui Google OAuth 2.0.",
          +"Memiliki akun Google"],                                      
      209 +    ["UC-04","Refresh Token","Memperbarui access token menggun
          +akan refresh token.","Refresh token valid"],                  
      210 +    ["UC-05","Logout","Mengakhiri sesi dan menghapus cookie.",
          +"Sudah login"],                                               
      211 +    ["UC-06","Membuat Board","Membuat Board baru; sistem otoma
          +tis buat 3 kolom default.","Sudah login"],                    
      212 +    ["UC-07","Melihat Daftar Board","Melihat semua Board, dapa
          +t dicari berdasarkan nama.","Sudah login"],                   
      213 +    ["UC-08","Membuka Board","Membuka Board dan melihat Kanban
          + Board.","Sudah login, memiliki Board"],                      
      214 +    ["UC-09","Mengubah Nama Board","Mengubah nama Board aktif.
          +","Sudah login, memiliki Board"],                             
      215 +    ["UC-10","Menghapus Board","Menghapus Board + cascade dele
          +te semua kolom dan tugas.","Sudah login, memiliki Board"],    
      216 +    ["UC-11","Menambah Kolom","Menambah kolom baru dengan nama
          + dan tipe status.","Sudah login, berada pada Board"],         
      217 +    ["UC-12","Mengubah Kolom","Mengubah nama dan tipe kolom.",
          +"Sudah login, memiliki kolom"],                               
      218 +    ["UC-13","Menghapus Kolom","Menghapus kolom + cascade dele
          +te tugasnya.","Sudah login, memiliki kolom"],                 
      219 +    ["UC-14","Mengurutkan Ulang Kolom","Mengubah urutan kolom 
          +via drag and drop.","Sudah login, ≥2 kolom"],                 
      220 +    ["UC-15","Membuat Tugas","Membuat tugas (title, desc, prio
          +rity, dueDate) pada kolom.","Sudah login, berada pada Board"],
      221 +    ["UC-16","Melihat Detail Tugas","Membuka modal detail tuga
          +s.","Sudah login, memiliki tugas"],                           
      222 +    ["UC-17","Mengubah Tugas","Memperbarui tugas; sistem hitun
          +g ulang prioritas efektif.","Sudah login, memiliki tugas"],   
      223 +    ["UC-18","Menghapus Tugas","Menghapus tugas dari Board.","
          +Sudah login, memiliki tugas"],                                
      224 +    ["UC-19","Memindahkan Tugas Antar Kolom","Drag and drop ke
          + kolom berbeda (POST /tasks/:id/move).","Sudah login, memiliki
          + tugas"],                                                     
      225 +    ["UC-20","Mengurutkan Ulang Tugas","Drag and drop dalam ko
          +lom sama (POST /tasks/:id/reorder).","Sudah login, memiliki tu
          +gas"],                                                        
      226 +    ["UC-21","Memantau Status Tugas","Melihat status tugas dar
          +i posisi kartu pada kolom.","Sudah login, berada pada Board"],
      227 +    ["UC-22","Melihat Dashboard","Melihat statistik ringkasan,
          + tren, dan distribusi prioritas.","Sudah login"],             
      228 +    ["UC-23","Melihat Analitik","Analitik detail, dapat difilt
          +er per Board dan rentang waktu.","Sudah login"],              
      229 +    ["UC-24","Melihat Riwayat Aktivitas","Timeline, heatmap 8 
          +minggu, streak, distribusi aksi.","Sudah login"],             
      230 +    ["UC-25","Memperbarui Profil","Mengubah nama tampilan.","S
          +udah login"],                                                 
      231 +    ["UC-26","Mengubah Kata Sandi","Mengubah kata sandi akun l
          +okal.","Sudah login (akun lokal)"],                           
      232    ],
      235 -  [13, 25, 38, 24]                                            
      233 +  [50, 90, 170, 107]                                          
      234  );
      237 -placeholder("[Gambar 4.1 Use Case Diagram — sisipkan diagram d
          -i sini]");                                                    
      235 +imageBlock("uc_diagram", "Gambar 4.1 Use Case Diagram Sistem T
          +askFlow");                                                    
      236  
      237  h3("4.3.2 Activity Diagram Registrasi");
      240 -para(                                                         
      241 -  "Activity diagram registrasi menggambarkan alur aktivitas pe
          -ndaftaran akun baru pada aplikasi TaskFlow " +                
      242 -  "melalui endpoint POST /auth/register."                     
      243 -);                                                            
      238 +para("Activity diagram registrasi menggambarkan alur aktivitas
          + pendaftaran akun baru melalui endpoint POST /auth/register. S
          +istem memvalidasi data, memeriksa keunikan email, mengenkripsi
          + kata sandi menggunakan bcrypt, menyimpan data pengguna, lalu 
          +menerbitkan pasangan access token dan refresh token.");       
      239  caption("Tabel 4.5 Alur Aktivitas Registrasi");
      245 -drawTable(                                                    
      246 -  ["Langkah", "Pengguna", "Sistem"],                          
      240 +table(                                                        
      241 +  ["Langkah","Pengguna","Sistem"],                            
      242    [
      248 -    ["1", "Membuka halaman /register", "-"],                  
      249 -    ["2", "Mengisi formulir (nama, email, kata sandi)", "-"], 
      250 -    ["3", "Menekan tombol Daftar", "-"],                      
      251 -    ["4", "-", "Memvalidasi data (class-validator: IsString, I
          -sEmail, Length)"],                                            
      252 -    ["4a", "Menerima pesan kesalahan", "Mengembalikan HTTP 400
          - Bad Request jika tidak valid"],                              
      253 -    ["5", "-", "Memeriksa keunikan email pada tabel users"],  
      254 -    ["5a", "Menerima pesan email sudah digunakan", "HTTP 400 j
          -ika email sudah terdaftar"],                                  
      255 -    ["6", "-", "Mengenkripsi kata sandi dengan bcrypt (SALT_RO
          -UND dari env)"],                                              
      256 -    ["7", "-", "Menyimpan pengguna ke tabel users (provider='l
          -ocal')"],                                                     
      257 -    ["8", "-", "Menerbitkan access token (JWT, 15 menit) dan r
          -efresh token (7 hari)"],                                      
      258 -    ["9", "-", "Menyimpan refresh token ke tabel refresh_token
          -s (dengan IP dan user-agent)"],                               
      259 -    ["10", "-", "Mengatur cookie HTTP-only: access_token dan r
          -efresh_token"],                                               
      260 -    ["11", "Diarahkan ke /dashboard", "Mengembalikan HTTP 201 
          -dengan data pengguna dan token"],                             
      243 +    ["1","Membuka halaman /register","-"],                    
      244 +    ["2","Mengisi formulir (nama, email, kata sandi)","-"],   
      245 +    ["3","Menekan tombol Daftar","-"],                        
      246 +    ["4","-","Memvalidasi data (class-validator)"],           
      247 +    ["4a","Menerima pesan kesalahan","HTTP 400 Bad Request jik
          +a tidak valid"],                                              
      248 +    ["5","-","Memeriksa keunikan email pada tabel users"],    
      249 +    ["5a","Menerima pesan email sudah digunakan","HTTP 400 jik
          +a email sudah terdaftar"],                                    
      250 +    ["6","-","Enkripsi kata sandi dengan bcrypt"],            
      251 +    ["7","-","Simpan pengguna ke tabel users (provider='local'
          +)"],                                                          
      252 +    ["8","-","Terbitkan access token (15 mnt) & refresh token 
          +(7 hari)"],                                                   
      253 +    ["9","-","Simpan refresh token ke refresh_tokens"],       
      254 +    ["10","-","Set cookie HTTP-only: access_token & refresh_to
          +ken"],                                                        
      255 +    ["11","Diarahkan ke /dashboard","HTTP 201 dengan data peng
          +guna dan token"],                                             
      256    ],
      262 -  [12, 44, 44]                                                
      257 +  [40, 170, 220]                                              
      258  );
      264 -placeholder("[Gambar 4.2 Activity Diagram Registrasi — sisipka
          -n diagram di sini]");                                         
      259 +imageBlock("activity_registrasi", "Gambar 4.2 Activity Diagram
          + Registrasi");                                                
      260  
      261  h3("4.3.3 Activity Diagram Login");
      267 -para(                                                         
      268 -  "Activity diagram login menggambarkan alur masuk ke sistem m
          -enggunakan email dan kata sandi " +                           
      269 -  "melalui endpoint POST /auth/login."                        
      270 -);                                                            
      262 +para("Activity diagram login menggambarkan alur masuk ke siste
          +m menggunakan email dan kata sandi melalui endpoint POST /auth
          +/login. Sistem mendukung dua mekanisme: email/kata sandi (loca
          +l) dan Google OAuth 2.0.");                                   
      263  caption("Tabel 4.6 Alur Aktivitas Login");
      272 -drawTable(                                                    
      273 -  ["Langkah", "Pengguna", "Sistem"],                          
      264 +table(                                                        
      265 +  ["Langkah","Pengguna","Sistem"],                            
      266    [
      275 -    ["1", "Membuka halaman /login", "-"],                     
      276 -    ["2", "Mengisi email dan kata sandi", "-"],               
      277 -    ["3", "Menekan tombol Masuk", "-"],                       
      278 -    ["4", "-", "Memvalidasi format data masukan"],            
      279 -    ["4a", "Menerima pesan validasi gagal", "HTTP 400 jika for
          -mat tidak valid"],                                            
      280 -    ["5", "-", "Mencari pengguna berdasarkan email di tabel us
          -ers"],                                                        
      281 -    ["5a", "Menerima pesan akun tidak ditemukan", "HTTP 401 Un
          -authorized"],                                                 
      282 -    ["6", "-", "Memverifikasi kata sandi dengan bcrypt.compare
          -()"],                                                         
      283 -    ["6a", "Menerima pesan kata sandi salah", "HTTP 401 Unauth
          -orized"],                                                     
      284 -    ["6b", "-", "Menolak login jika provider='google' (akun OA
          -uth)"],                                                       
      285 -    ["7", "-", "Menerbitkan access token dan refresh token bar
          -u"],                                                          
      286 -    ["8", "-", "Menyimpan refresh token ke tabel refresh_token
          -s"],                                                          
      287 -    ["9", "-", "Mengatur cookie HTTP-only access_token dan ref
          -resh_token"],                                                 
      288 -    ["10", "Diarahkan ke /dashboard", "Mengembalikan HTTP 200 
          -dengan accessToken dan refreshToken"],                        
      267 +    ["1","Membuka halaman /login","-"],                       
      268 +    ["2","Mengisi email dan kata sandi","-"],                 
      269 +    ["3","Menekan tombol Masuk","-"],                         
      270 +    ["4","-","Memvalidasi format data masukan"],              
      271 +    ["4a","Menerima pesan validasi gagal","HTTP 400 jika forma
          +t tidak valid"],                                              
      272 +    ["5","-","Mencari pengguna berdasarkan email"],           
      273 +    ["5a","Menerima pesan akun tidak ditemukan","HTTP 401 Unau
          +thorized"],                                                   
      274 +    ["6","-","Cek provider='google' — tolak jika akun OAuth"],
      275 +    ["7","-","Verifikasi kata sandi dengan bcrypt.compare()"],
      276 +    ["7a","Menerima pesan kata sandi salah","HTTP 401 Unauthor
          +ized"],                                                       
      277 +    ["8","-","Terbitkan access token & refresh token baru"],  
      278 +    ["9","-","Simpan refresh token, set cookie HTTP-only"],   
      279 +    ["10","Diarahkan ke /dashboard","HTTP 200 dengan accessTok
          +en & refreshToken"],                                          
      280    ],
      290 -  [12, 44, 44]                                                
      281 +  [40, 170, 220]                                              
      282  );
      292 -placeholder("[Gambar 4.3 Activity Diagram Login — sisipkan dia
          -gram di sini]");                                              
      283 +imageBlock("activity_login", "Gambar 4.3 Activity Diagram Logi
          +n");                                                          
      284  
      285  h3("4.3.4 Activity Diagram Kelola Workspace");
      295 -para(                                                         
      296 -  "Activity diagram kelola Workspace (Board) menggambarkan alu
          -r pembuatan, perubahan nama, dan penghapusan Board. " +       
      297 -  "Semua endpoint Board dilindungi JwtAuthGuard dan memvalidas
          -i kepemilikan Board sebelum setiap operasi."                  
      298 -);                                                            
      286 +para("Activity diagram kelola Workspace menggambarkan alur pem
          +buatan, perubahan nama, dan penghapusan Board. Semua endpoint 
          +dilindungi JwtAuthGuard dan memvalidasi kepemilikan Board (ass
          +ertOwnership). Saat Board dibuat, sistem otomatis membuat tiga
          + kolom default dalam satu transaksi.");                       
      287  caption("Tabel 4.7 Alur Aktivitas Pembuatan Board");
      300 -drawTable(                                                    
      301 -  ["Langkah", "Pengguna", "Sistem"],                          
      288 +table(                                                        
      289 +  ["Langkah","Pengguna","Sistem"],                            
      290    [
      303 -    ["1", "Menekan tombol New board", "-"],                   
      304 -    ["2", "Mengisi nama Board pada modal (max 100 karakter)", 
          -"-"],                                                         
      305 -    ["3", "Menekan tombol Simpan", "-"],                      
      306 -    ["4", "-", "Memvalidasi nama Board (IsString, Length 1–100
          -)"],                                                          
      307 -    ["5", "-", "Menyimpan Board ke tabel boards beserta 3 kolo
          -m default: Todo (TODO, pos 0), Doing (IN_PROGRESS, pos 1), Don
          -e (DONE, pos 2) — dalam satu transaksi"],                     
      308 -    ["6", "Browser diarahkan ke /boards/:id", "Mengembalikan B
          -oard dengan kolom-kolom default"],                            
      291 +    ["1","Menekan tombol New board","-"],                     
      292 +    ["2","Mengisi nama Board (max 100 karakter)","-"],        
      293 +    ["3","Menekan Simpan","-"],                               
      294 +    ["4","-","Validasi nama Board"],                          
      295 +    ["5","-","Simpan Board + 3 kolom default dalam 1 transaksi
          +: Todo (TODO, pos 0), Doing (IN_PROGRESS, pos 1), Done (DONE, 
          +pos 2)"],                                                     
      296 +    ["6","Redirect ke /boards/:id","Kembalikan Board dengan ko
          +lom-kolom default"],                                          
      297    ],
      310 -  [12, 44, 44]                                                
      298 +  [40, 170, 220]                                              
      299  );
      312 -caption("Tabel 4.8 Alur Aktivitas Perubahan Nama Board");     
      313 -drawTable(                                                    
      314 -  ["Langkah", "Pengguna", "Sistem"],                          
      315 -  [                                                           
      316 -    ["1", "Menu aksi Board → Rename board", "-"],             
      317 -    ["2", "Mengubah nama pada modal", "-"],                   
      318 -    ["3", "Menekan Save changes", "-"],                       
      319 -    ["4", "-", "Memvalidasi kepemilikan Board (assertOwnership
          -)"],                                                          
      320 -    ["4a", "Menerima HTTP 403", "Forbidden jika bukan pemilik"
          -],                                                            
      321 -    ["5", "-", "Memperbarui nama Board di tabel boards"],     
      322 -    ["6", "Nama diperbarui di tampilan", "Mengembalikan data B
          -oard terbaru"],                                               
      323 -  ],                                                          
      324 -  [12, 44, 44]                                                
      325 -);                                                            
      326 -caption("Tabel 4.9 Alur Aktivitas Penghapusan Board");        
      327 -drawTable(                                                    
      328 -  ["Langkah", "Pengguna", "Sistem"],                          
      329 -  [                                                           
      330 -    ["1", "Menu aksi Board → Delete board", "-"],             
      331 -    ["2", "Mengonfirmasi pada dialog", "-"],                  
      332 -    ["3", "-", "Memvalidasi kepemilikan Board"],              
      333 -    ["4", "-", "Menghapus Board; cascade delete otomatis hapus
          - seluruh columns, tasks, activities"],                        
      334 -    ["5", "Browser diarahkan ke /boards", "Mengembalikan { id,
          - deleted: true }"],                                           
      335 -  ],                                                          
      336 -  [12, 44, 44]                                                
      337 -);                                                            
      338 -placeholder("[Gambar 4.4 Activity Diagram Kelola Workspace — s
          -isipkan diagram di sini]");                                   
      300 +imageBlock("activity_workspace", "Gambar 4.4 Activity Diagram 
          +Kelola Workspace");                                           
      301  
      302  h3("4.3.5 Activity Diagram Kelola Tugas");
      341 -para(                                                         
      342 -  "Activity diagram kelola tugas menggambarkan alur CRUD tugas
          -. Tugas baru ditempatkan di posisi terakhir kolom (position = 
          -count). " +                                                   
      343 -  "Sistem menerapkan eskalasi prioritas: jika tenggat waktu de
          -kat, priority efektif dinaikkan otomatis di atas basePriority.
          - " +                                                          
      344 -  "Setiap operasi dicatat ke tabel activities."               
      345 -);                                                            
      346 -caption("Tabel 4.10 Alur Aktivitas CRUD Tugas");              
      347 -drawTable(                                                    
      348 -  ["Operasi", "Endpoint", "Langkah Pengguna", "Respons Sistem"
          -],                                                            
      303 +para("Activity diagram kelola tugas menggambarkan alur CRUD tu
          +gas. Tugas baru ditempatkan di posisi terakhir kolom (position
          + = count). Sistem menerapkan eskalasi prioritas otomatis; seti
          +ap operasi dicatat ke tabel activities.");                    
      304 +caption("Tabel 4.9 Alur Aktivitas CRUD Tugas");               
      305 +table(                                                        
      306 +  ["Operasi","Endpoint","Langkah","Respons Sistem"],          
      307    [
      350 -    ["Create", "POST /tasks", "Buka form tambah → isi title, d
          -escription, priority, dueDate → Simpan", "Validasi → hitung po
          -sisi → terapkan eskalasi prioritas → simpan → log TASK_CREATED
          - → tugas muncul di kolom"],                                   
      351 -    ["Read", "GET /tasks/:id", "Klik kartu tugas di Board", "V
          -alidasi kepemilikan → tampilkan detail di TaskModal"],        
      352 -    ["Update", "PATCH /tasks/:id", "Buka modal → ubah data → S
          -impan", "Validasi kepemilikan → hitung ulang priority efektif 
          -(jika priority/dueDate berubah) → update → log TASK_UPDATED"],
      353 -    ["Delete", "DELETE /tasks/:id", "Buka modal → klik Hapus →
          - konfirmasi", "Validasi kepemilikan → hapus tugas → geser posi
          -si tugas di bawahnya (position-1) dalam transaksi → log TASK_D
          -ELETED"],                                                     
      308 +    ["Create","POST /tasks","Buka form → isi data → Simpan","V
          +alidasi → hitung posisi → eskalasi prioritas → simpan → log TA
          +SK_CREATED"],                                                 
      309 +    ["Read","GET /tasks/:id","Klik kartu tugas","Validasi kepe
          +milikan → tampilkan detail di TaskModal"],                    
      310 +    ["Update","PATCH /tasks/:id","Buka modal → ubah data → Sim
          +pan","Validasi kepemilikan → hitung ulang priority → update → 
          +log TASK_UPDATED"],                                           
      311 +    ["Delete","DELETE /tasks/:id","Klik Hapus → konfirmasi","V
          +alidasi kepemilikan → hapus + geser posisi → log TASK_DELETED"
          +],                                                            
      312    ],
      355 -  [12, 17, 36, 35]                                            
      313 +  [50, 90, 140, 150]                                          
      314  );
      357 -placeholder("[Gambar 4.5 Activity Diagram Kelola Tugas — sisip
          -kan diagram di sini]");                                       
      315 +imageBlock("activity_tugas", "Gambar 4.5 Activity Diagram Kelo
          +la Tugas");                                                   
      316  
      317  h3("4.3.6 Activity Diagram Perubahan Status Tugas");
      360 -para(                                                         
      361 -  "Sistem membedakan dua jenis operasi drag and drop: (1) Move
          - — memindahkan tugas ke kolom berbeda, dan " +                
      362 -  "(2) Reorder — mengurutkan ulang tugas dalam kolom yang sama
          -. Frontend menerapkan optimistic UI; " +                      
      363 -  "jika server error, sistem melakukan refetch otomatis."     
      364 -);                                                            
      365 -caption("Tabel 4.11 Alur Aktivitas Perpindahan Tugas Antar Kol
          -om (Move)");                                                  
      366 -drawTable(                                                    
      367 -  ["Langkah", "Pengguna / Frontend", "Sistem (Backend)"],     
      318 +para("Sistem membedakan dua jenis operasi drag and drop: (1) M
          +ove — memindahkan tugas ke kolom berbeda melalui POST /tasks/:
          +id/move, dan (2) Reorder — mengurutkan ulang tugas dalam kolom
          + yang sama melalui POST /tasks/:id/reorder. Frontend menerapka
          +n optimistic UI update; jika server error, sistem melakukan re
          +fetch otomatis.");                                            
      319 +caption("Tabel 4.10 Alur Aktivitas Move (Antar Kolom)");      
      320 +table(                                                        
      321 +  ["Langkah","Pengguna / Frontend","Sistem (Backend)"],       
      322    [
      369 -    ["1", "Seret kartu tugas ke kolom tujuan yang berbeda", "-
          -"],                                                           
      370 -    ["2", "Lepaskan kartu pada kolom tujuan", "-"],           
      371 -    ["3", "Frontend perbarui tampilan secara optimistic", "-"]
          -,                                                             
      372 -    ["4", "Frontend panggil POST /tasks/:id/move { targetColum
          -nId, position }", "-"],                                       
      373 -    ["5", "-", "Validasi kepemilikan tugas dan kolom tujuan"],
      374 -    ["5a", "-", "HTTP 400 jika kolom tujuan di Board berbeda"]
          -,                                                             
      375 -    ["6", "-", "Transaksi: geser posisi di kolom asal → geser 
          -di kolom tujuan → update columnId & position"],               
      376 -    ["7", "-", "Log TASK_MOVED: { fromColumnId, toColumnId, fr
          -omPosition, toPosition }"],                                   
      377 -    ["8", "Tampilan sesuai posisi baru", "Mengembalikan data t
          -ugas terbaru"],                                               
      378 -    ["8a", "Refetch Board jika server error", "-"],           
      323 +    ["1","Seret kartu ke kolom tujuan yang berbeda","-"],     
      324 +    ["2-3","Lepaskan; frontend optimistic update","-"],       
      325 +    ["4","Frontend: POST /tasks/:id/move { targetColumnId, pos
          +ition }","-"],                                                
      326 +    ["5","-","Validasi kepemilikan; HTTP 400 jika Board berbed
          +a"],                                                          
      327 +    ["6","-","Transaksi: geser kolom asal → geser kolom tujuan
          + → UPDATE columnId & position"],                              
      328 +    ["7","-","Log TASK_MOVED: { fromColumnId, toColumnId, from
          +Position, toPosition }"],                                     
      329 +    ["8","Tampilan sesuai posisi baru","HTTP 200 atau refetch 
          +jika error"],                                                 
      330    ],
      380 -  [12, 44, 44]                                                
      331 +  [40, 190, 200]                                              
      332  );
      382 -caption("Tabel 4.12 Alur Aktivitas Pengurutan Ulang Tugas dala
          -m Kolom (Reorder)");                                          
      383 -drawTable(                                                    
      384 -  ["Langkah", "Pengguna / Frontend", "Sistem (Backend)"],     
      333 +imageBlock("activity_move", "Gambar 4.6a Activity Diagram Move
          + (Antar Kolom)");                                             
      334 +                                                              
      335 +caption("Tabel 4.11 Alur Aktivitas Reorder (Dalam Kolom)");   
      336 +table(                                                        
      337 +  ["Langkah","Pengguna / Frontend","Sistem (Backend)"],       
      338    [
      386 -    ["1", "Seret kartu ke posisi baru dalam kolom yang sama", 
          -"-"],                                                         
      387 -    ["2", "Lepaskan kartu", "-"],                             
      388 -    ["3", "Frontend perbarui tampilan secara optimistic", "-"]
          -,                                                             
      389 -    ["4", "Frontend panggil POST /tasks/:id/reorder { position
          - }", "-"],                                                    
      390 -    ["5", "-", "Validasi kepemilikan tugas"],                 
      391 -    ["6", "-", "Transaksi: increment/decrement posisi tugas te
          -rpengaruh → update posisi tugas yang dipindah"],              
      392 -    ["7", "-", "Log TASK_REORDERED: { columnId, fromPosition, 
          -toPosition }"],                                               
      339 +    ["1","Seret kartu ke posisi baru dalam kolom yang sama","-
          +"],                                                           
      340 +    ["2-3","Lepaskan; frontend optimistic update","-"],       
      341 +    ["4","Frontend: POST /tasks/:id/reorder { position }","-"]
          +,                                                             
      342 +    ["5","-","Validasi kepemilikan"],                         
      343 +    ["6","-","Transaksi: increment/decrement posisi tugas yang
          + terpengaruh → UPDATE posisi"],                               
      344 +    ["7","-","Log TASK_REORDERED: { columnId, fromPosition, to
          +Position }"],                                                 
      345    ],
      394 -  [12, 44, 44]                                                
      346 +  [40, 190, 200]                                              
      347  );
      396 -placeholder("[Gambar 4.6 Activity Diagram Perubahan Status Tug
          -as — sisipkan diagram di sini]");                             
      348 +imageBlock("activity_reorder", "Gambar 4.6b Activity Diagram R
          +eorder (Dalam Kolom)");                                       
      349  
      350  h3("4.3.7 Class Diagram");
      399 -para(                                                         
      400 -  "Class diagram menggambarkan struktur statis sistem berdasar
          -kan model data Prisma dan arsitektur service backend. " +     
      401 -  "Sistem terdiri dari enam model utama yang saling berelasi."
      402 -);                                                            
      403 -caption("Tabel 4.13 Deskripsi Class Diagram");                
      404 -drawTable(                                                    
      405 -  ["Kelas", "Atribut Utama", "Relasi"],                       
      351 +para("Class diagram menggambarkan struktur statis sistem berda
          +sarkan model data Prisma. Sistem terdiri dari enam model utama
          + yang saling berelasi.");                                     
      352 +caption("Tabel 4.12 Deskripsi Class Diagram");                
      353 +table(                                                        
      354 +  ["Kelas","Atribut Utama","Relasi"],                         
      355    [
      407 -    ["User", "id: UUID\nemail: String (unique)\npassword: Stri
          -ng?\nname: String?\nprovider: String\ngoogleId: String?\navata
          -rUrl: String?", "1 User → * RefreshToken\n1 User → * Board"], 
      408 -    ["RefreshToken", "id: UUID\ntoken: String (unique)\nuserId
          -: UUID (FK)\nip: String\ndevice: String\nexpiresAt: DateTime\n
          -revoked: Boolean", "* RefreshToken → 1 User"],                
      409 -    ["Board\n(Workspace)", "id: UUID\nname: String\nuserId: UU
          -ID (FK)", "* Board → 1 User\n1 Board → * Column\n1 Board → * A
          -ctivity"],                                                    
      410 -    ["Column", "id: UUID\nname: String\nposition: Int\ntype: C
          -olumnType\nboardId: UUID (FK)", "* Column → 1 Board\n1 Column 
          -→ * Task"],                                                   
      411 -    ["Task", "id: UUID\ntitle: String\ndescription: String?\np
          -riority: TaskPriority\nbasePriority: TaskPriority\nposition: I
          -nt\ndueDate: DateTime?\ncolumnId: UUID (FK)", "* Task → 1 Colu
          -mn\n1 Task → * Activity (opsional)"],                         
      412 -    ["Activity", "id: UUID\naction: ActivityAction\nmetadata: 
          -JSON?\nboardId: UUID (FK)\ntaskId: UUID? (FK, SET NULL)", "* A
          -ctivity → 1 Board\n* Activity → 0..1 Task"],                  
      356 +    ["User","id, email, password?, name?, provider, googleId?,
          + avatarUrl?","1 User → * RefreshToken\n1 User → * Board"],    
      357 +    ["RefreshToken","id, token, userId, ip, device, expiresAt,
          + revoked","* RefreshToken → 1 User"],                         
      358 +    ["Board","id, name, userId","* Board → 1 User\n1 Board → *
          + Column\n1 Board → * Activity"],                              
      359 +    ["Column","id, name, position, type (ColumnType), boardId"
          +,"* Column → 1 Board\n1 Column → * Task"],                    
      360 +    ["Task","id, title, description?, priority, basePriority, 
          +position, dueDate?, columnId","* Task → 1 Column\n1 Task → * A
          +ctivity (opsional)"],                                         
      361 +    ["Activity","id, action (ActivityAction), metadata?, board
          +Id, taskId?","* Activity → 1 Board\n* Activity → 0..1 Task"], 
      362    ],
      414 -  [16, 42, 42]                                                
      363 +  [80, 180, 170]                                              
      364  );
      416 -placeholder("[Gambar 4.7 Class Diagram — sisipkan diagram di s
          -ini]");                                                       
      365 +imageBlock("class_diagram", "Gambar 4.7 Class Diagram Sistem T
          +askFlow");                                                    
      366  
      418 -// ── 4.4 ────────────────────────────────────────────────────
          -──────────────────                                            
      367  h2("4.4 Perancangan Basis Data");
      368  h3("4.4.1 Entity Relationship Diagram");
      421 -para(                                                         
      422 -  "Entity Relationship Diagram (ERD) menggambarkan relasi anta
          -r entitas dalam basis data PostgreSQL. " +                    
      423 -  "Sistem memiliki enam entitas dengan relasi One-to-Many. Sel
          -uruh primary key menggunakan tipe UUID. " +                   
      424 -  "Cascade delete diterapkan pada Board → Column → Task sehing
          -ga penghapusan Board menghapus seluruh data terkait."         
      425 -);                                                            
      426 -caption("Tabel 4.14 Relasi Antar Entitas Basis Data");        
      427 -drawTable(                                                    
      428 -  ["Entitas Induk", "Entitas Anak", "Kardinalitas", "On Delete
          -"],                                                           
      369 +para("Entity Relationship Diagram (ERD) menggambarkan relasi a
          +ntar entitas dalam basis data PostgreSQL yang dikelola melalui
          + Prisma ORM. Sistem memiliki enam entitas dengan relasi One-to
          +-Many. Seluruh primary key menggunakan tipe UUID. Cascade dele
          +te diterapkan pada Board → Column → Task.");                  
      370 +caption("Tabel 4.13 Relasi Antar Entitas Basis Data");        
      371 +table(                                                        
      372 +  ["Entitas Induk","Entitas Anak","Kardinalitas","On Delete"],
      373    [
      430 -    ["users", "refresh_tokens", "One-to-Many", "Cascade"],    
      431 -    ["users", "boards", "One-to-Many", "Cascade"],            
      432 -    ["boards", "columns", "One-to-Many", "Cascade"],          
      433 -    ["boards", "activities", "One-to-Many", "Cascade"],       
      434 -    ["columns", "tasks", "One-to-Many", "Cascade"],           
      435 -    ["tasks", "activities (task_id)", "One-to-Many (opsional)"
          -, "Set Null"],                                                
      374 +    ["users","refresh_tokens","One-to-Many","Cascade"],       
      375 +    ["users","boards","One-to-Many","Cascade"],               
      376 +    ["boards","columns","One-to-Many","Cascade"],             
      377 +    ["boards","activities","One-to-Many","Cascade"],          
      378 +    ["columns","tasks","One-to-Many","Cascade"],              
      379 +    ["tasks","activities (task_id)","One-to-Many (opsional)","
          +Set Null"],                                                   
      380    ],
      437 -  [28, 28, 24, 20]                                            
      381 +  [100, 100, 120, 110]                                        
      382  );
      439 -placeholder("[Gambar 4.8 Entity Relationship Diagram — sisipka
          -n diagram di sini]");                                         
      383 +imageBlock("erd", "Gambar 4.8 Entity Relationship Diagram Sist
          +em TaskFlow");                                                
      384  
      385  h3("4.4.2 Struktur Tabel");
      386  para("Berikut adalah struktur lengkap tabel basis data sistem 
           TaskFlow berdasarkan skema Prisma yang diimplementasikan.");
      387 +caption("Tabel 4.14 Struktur Tabel users");                   
      388 +table(["Kolom","Tipe Data","Constraint","Keterangan"],[       
      389 +  ["id","UUID","PK, DEFAULT uuid()","Identifikasi unik penggun
          +a"],                                                          
      390 +  ["email","VARCHAR","UNIQUE, NOT NULL","Alamat email pengguna
          +"],                                                           
      391 +  ["password","VARCHAR","NULLABLE","Hash bcrypt (null untuk ak
          +un OAuth)"],                                                  
      392 +  ["name","VARCHAR","NULLABLE","Nama tampilan pengguna"],     
      393 +  ["provider","VARCHAR","NOT NULL, DEFAULT 'local'","'local' a
          +tau 'google'"],                                               
      394 +  ["google_id","VARCHAR","UNIQUE, NULLABLE","ID akun Google OA
          +uth"],                                                        
      395 +  ["avatar_url","VARCHAR","NULLABLE","URL foto profil Google"]
          +,                                                             
      396 +  ["created_at","TIMESTAMP","NOT NULL, DEFAULT now()","Waktu p
          +embuatan akun"],                                              
      397 +  ["updated_at","TIMESTAMP","NOT NULL, @updatedAt","Waktu pemb
          +aruan terakhir"],                                             
      398 +],[80,70,120,160]);                                           
      399 +caption("Tabel 4.15 Struktur Tabel refresh_tokens");          
      400 +table(["Kolom","Tipe Data","Constraint","Keterangan"],[       
      401 +  ["id","UUID","PK","Identifikasi unik token"],               
      402 +  ["token","VARCHAR","UNIQUE, NOT NULL","Nilai refresh token"]
          +,                                                             
      403 +  ["user_id","UUID","FK → users(id), CASCADE","Pemilik token"]
          +,                                                             
      404 +  ["ip","VARCHAR","NOT NULL","IP address saat token dibuat"], 
      405 +  ["device","VARCHAR","NOT NULL","User-agent perangkat"],     
      406 +  ["created_at","TIMESTAMP","NOT NULL","Waktu dibuat"],       
      407 +  ["expires_at","TIMESTAMP","NOT NULL, INDEX","Waktu kedaluwar
          +sa (7 hari)"],                                                
      408 +  ["revoked","BOOLEAN","NOT NULL, DEFAULT false","Status penca
          +butan token"],                                                
      409 +],[80,70,120,160]);                                           
      410 +caption("Tabel 4.16 Struktur Tabel boards");                  
      411 +table(["Kolom","Tipe Data","Constraint","Keterangan"],[       
      412 +  ["id","UUID","PK","Identifikasi unik Board"],               
      413 +  ["name","VARCHAR","NOT NULL, max 100 kar.","Nama Board"],   
      414 +  ["user_id","UUID","FK → users(id), CASCADE, INDEX","Pemilik 
          +Board"],                                                      
      415 +  ["created_at","TIMESTAMP","NOT NULL","Waktu pembuatan"],    
      416 +  ["updated_at","TIMESTAMP","NOT NULL","Waktu pembaruan terakh
          +ir"],                                                         
      417 +],[80,70,120,160]);                                           
      418 +caption("Tabel 4.17 Struktur Tabel columns");                 
      419 +table(["Kolom","Tipe Data","Constraint","Keterangan"],[       
      420 +  ["id","UUID","PK","Identifikasi unik kolom"],               
      421 +  ["name","VARCHAR","NOT NULL, max 50 kar.","Nama kolom"],    
      422 +  ["position","INTEGER","NOT NULL","Urutan tampil kolom pada B
          +oard"],                                                       
      423 +  ["type","ENUM(ColumnType)","NOT NULL, DEFAULT 'TODO'","TODO,
          + IN_PROGRESS, atau DONE"],                                    
      424 +  ["board_id","UUID","FK → boards(id), CASCADE, INDEX","Board 
          +tempat kolom berada"],                                        
      425 +],[80,70,120,160]);                                           
      426 +caption("Tabel 4.18 Struktur Tabel tasks");                   
      427 +table(["Kolom","Tipe Data","Constraint","Keterangan"],[       
      428 +  ["id","UUID","PK","Identifikasi unik tugas"],               
      429 +  ["title","VARCHAR","NOT NULL, max 200 kar.","Judul tugas"], 
      430 +  ["description","TEXT","NULLABLE, max 2000 kar.","Deskripsi t
          +ugas"],                                                       
      431 +  ["priority","ENUM(TaskPriority)","NOT NULL, DEFAULT 'MEDIUM'
          +","Prioritas efektif (dapat dinaikkan otomatis)"],            
      432 +  ["base_priority","ENUM(TaskPriority)","NOT NULL, DEFAULT 'ME
          +DIUM'","Prioritas yang ditetapkan pengguna"],                 
      433 +  ["position","INTEGER","NOT NULL","Urutan tampil dalam kolom"
          +],                                                            
      434 +  ["due_date","TIMESTAMP","NULLABLE, INDEX","Tenggat waktu tug
          +as"],                                                         
      435 +  ["column_id","UUID","FK → columns(id), CASCADE, INDEX","Kolo
          +m tempat tugas berada"],                                      
      436 +  ["created_at","TIMESTAMP","NOT NULL","Waktu pembuatan"],    
      437 +  ["updated_at","TIMESTAMP","NOT NULL","Waktu pembaruan terakh
          +ir"],                                                         
      438 +],[80,70,120,160]);                                           
      439 +caption("Tabel 4.19 Struktur Tabel activities");              
      440 +table(["Kolom","Tipe Data","Constraint","Keterangan"],[       
      441 +  ["id","UUID","PK","Identifikasi unik aktivitas"],           
      442 +  ["action","ENUM(ActivityAction)","NOT NULL","TASK_CREATED, T
          +ASK_UPDATED, TASK_MOVED, TASK_DELETED, TASK_REORDERED"],      
      443 +  ["metadata","JSONB","NULLABLE","Payload fleksibel (contoh TA
          +SK_MOVED: { fromColumnId, toColumnId, fromPosition, toPosition
          + })"],                                                        
      444 +  ["board_id","UUID","FK → boards(id), CASCADE, INDEX","Board 
          +tempat aktivitas terjadi"],                                   
      445 +  ["task_id","UUID","FK → tasks(id), SET NULL, NULLABLE","Tuga
          +s terlibat (SET NULL agar riwayat tetap ada setelah tugas diha
          +pus)"],                                                       
      446 +  ["created_at","TIMESTAMP","NOT NULL","Waktu aktivitas dicata
          +t"],                                                          
      447 +],[80,70,120,160]);                                           
      448  
      444 -caption("Tabel 4.15 Struktur Tabel users");                   
      445 -drawTable(                                                    
      446 -  ["Kolom", "Tipe Data", "Constraint", "Keterangan"],         
      447 -  [                                                           
      448 -    ["id", "UUID", "PK, DEFAULT uuid()", "Identifikasi unik pe
          -ngguna"],                                                     
      449 -    ["email", "VARCHAR", "UNIQUE, NOT NULL", "Alamat email pen
          -gguna"],                                                      
      450 -    ["password", "VARCHAR", "NULLABLE", "Hash bcrypt (null unt
          -uk akun OAuth)"],                                             
      451 -    ["name", "VARCHAR", "NULLABLE", "Nama tampilan pengguna"],
      452 -    ["provider", "VARCHAR", "NOT NULL, DEFAULT 'local'", "'loc
          -al' atau 'google'"],                                          
      453 -    ["google_id", "VARCHAR", "UNIQUE, NULLABLE", "ID akun Goog
          -le OAuth"],                                                   
      454 -    ["avatar_url", "VARCHAR", "NULLABLE", "URL foto profil Goo
          -gle"],                                                        
      455 -    ["created_at", "TIMESTAMP", "NOT NULL, DEFAULT now()", "Wa
          -ktu pembuatan akun"],                                         
      456 -    ["updated_at", "TIMESTAMP", "NOT NULL, @updatedAt", "Waktu
          - pembaruan terakhir"],                                        
      457 -  ],                                                          
      458 -  [22, 18, 30, 30]                                            
      459 -);                                                            
      460 -                                                              
      461 -caption("Tabel 4.16 Struktur Tabel refresh_tokens");          
      462 -drawTable(                                                    
      463 -  ["Kolom", "Tipe Data", "Constraint", "Keterangan"],         
      464 -  [                                                           
      465 -    ["id", "UUID", "PK", "Identifikasi unik token"],          
      466 -    ["token", "VARCHAR", "UNIQUE, NOT NULL", "Nilai refresh to
          -ken"],                                                        
      467 -    ["user_id", "UUID", "FK → users(id), CASCADE", "Pemilik to
          -ken"],                                                        
      468 -    ["ip", "VARCHAR", "NOT NULL", "IP address saat token dibua
          -t"],                                                          
      469 -    ["device", "VARCHAR", "NOT NULL", "User-agent perangkat"],
      470 -    ["created_at", "TIMESTAMP", "NOT NULL", "Waktu dibuat"],  
      471 -    ["expires_at", "TIMESTAMP", "NOT NULL, INDEX", "Waktu keda
          -luwarsa (7 hari)"],                                           
      472 -    ["revoked", "BOOLEAN", "NOT NULL, DEFAULT false", "Status 
          -pencabutan token"],                                           
      473 -  ],                                                          
      474 -  [22, 18, 30, 30]                                            
      475 -);                                                            
      476 -                                                              
      477 -caption("Tabel 4.17 Struktur Tabel boards");                  
      478 -drawTable(                                                    
      479 -  ["Kolom", "Tipe Data", "Constraint", "Keterangan"],         
      480 -  [                                                           
      481 -    ["id", "UUID", "PK", "Identifikasi unik Board"],          
      482 -    ["name", "VARCHAR", "NOT NULL, max 100 kar.", "Nama Board"
          -],                                                            
      483 -    ["user_id", "UUID", "FK → users(id), CASCADE, INDEX", "Pem
          -ilik Board"],                                                 
      484 -    ["created_at", "TIMESTAMP", "NOT NULL", "Waktu pembuatan"]
          -,                                                             
      485 -    ["updated_at", "TIMESTAMP", "NOT NULL", "Waktu pembaruan t
          -erakhir"],                                                    
      486 -  ],                                                          
      487 -  [22, 18, 30, 30]                                            
      488 -);                                                            
      489 -                                                              
      490 -caption("Tabel 4.18 Struktur Tabel columns");                 
      491 -drawTable(                                                    
      492 -  ["Kolom", "Tipe Data", "Constraint", "Keterangan"],         
      493 -  [                                                           
      494 -    ["id", "UUID", "PK", "Identifikasi unik kolom"],          
      495 -    ["name", "VARCHAR", "NOT NULL, max 50 kar.", "Nama kolom"]
          -,                                                             
      496 -    ["position", "INTEGER", "NOT NULL", "Urutan tampil kolom p
          -ada Board"],                                                  
      497 -    ["type", "ENUM(ColumnType)", "NOT NULL, DEFAULT 'TODO'", "
          -TODO, IN_PROGRESS, atau DONE"],                               
      498 -    ["board_id", "UUID", "FK → boards(id), CASCADE, INDEX", "B
          -oard tempat kolom berada"],                                   
      499 -  ],                                                          
      500 -  [22, 18, 30, 30]                                            
      501 -);                                                            
      502 -                                                              
      503 -caption("Tabel 4.19 Struktur Tabel tasks");                   
      504 -drawTable(                                                    
      505 -  ["Kolom", "Tipe Data", "Constraint", "Keterangan"],         
      506 -  [                                                           
      507 -    ["id", "UUID", "PK", "Identifikasi unik tugas"],          
      508 -    ["title", "VARCHAR", "NOT NULL, max 200 kar.", "Judul tuga
          -s"],                                                          
      509 -    ["description", "TEXT", "NULLABLE, max 2000 kar.", "Deskri
          -psi tugas"],                                                  
      510 -    ["priority", "ENUM(TaskPriority)", "NOT NULL, DEFAULT 'MED
          -IUM'", "Prioritas efektif (dapat dinaikkan otomatis)"],       
      511 -    ["base_priority", "ENUM(TaskPriority)", "NOT NULL, DEFAULT
          - 'MEDIUM'", "Prioritas yang ditetapkan pengguna"],            
      512 -    ["position", "INTEGER", "NOT NULL", "Urutan tampil dalam k
          -olom"],                                                       
      513 -    ["due_date", "TIMESTAMP", "NULLABLE, INDEX", "Tenggat wakt
          -u tugas"],                                                    
      514 -    ["column_id", "UUID", "FK → columns(id), CASCADE, INDEX", 
          -"Kolom tempat tugas berada (menentukan status)"],             
      515 -    ["created_at", "TIMESTAMP", "NOT NULL", "Waktu pembuatan"]
          -,                                                             
      516 -    ["updated_at", "TIMESTAMP", "NOT NULL", "Waktu pembaruan t
          -erakhir"],                                                    
      517 -  ],                                                          
      518 -  [22, 18, 30, 30]                                            
      519 -);                                                            
      520 -                                                              
      521 -caption("Tabel 4.20 Struktur Tabel activities");              
      522 -drawTable(                                                    
      523 -  ["Kolom", "Tipe Data", "Constraint", "Keterangan"],         
      524 -  [                                                           
      525 -    ["id", "UUID", "PK", "Identifikasi unik aktivitas"],      
      526 -    ["action", "ENUM(ActivityAction)", "NOT NULL", "TASK_CREAT
          -ED, TASK_UPDATED, TASK_MOVED, TASK_DELETED, TASK_REORDERED"], 
      527 -    ["metadata", "JSONB", "NULLABLE", "Payload fleksibel per j
          -enis aksi. Contoh TASK_MOVED: { fromColumnId, toColumnId, from
          -Position, toPosition }"],                                     
      528 -    ["board_id", "UUID", "FK → boards(id), CASCADE, INDEX", "B
          -oard tempat aktivitas terjadi"],                              
      529 -    ["task_id", "UUID", "FK → tasks(id), SET NULL, NULLABLE, I
          -NDEX", "Tugas terlibat. SET NULL agar riwayat tetap ada setela
          -h tugas dihapus"],                                            
      530 -    ["created_at", "TIMESTAMP", "NOT NULL", "Waktu aktivitas d
          -icatat"],                                                     
      531 -  ],                                                          
      532 -  [22, 18, 30, 30]                                            
      533 -);                                                            
      534 -                                                              
      535 -// ── 4.5 ────────────────────────────────────────────────────
          -──────────────────                                            
      449  h2("4.5 Perancangan Antarmuka");
      537 -para(                                                         
      538 -  "Aplikasi TaskFlow terdiri dari beberapa halaman yang terbag
          -i dalam dua layout: layout publik " +                         
      539 -  "(halaman utama, login, registrasi) dan layout dashboard (da
          -shboard, boards, kanban board, analytics, " +                 
      540 -  "activities, profile). Perancangan antarmuka berikut mendesk
          -ripsikan komponen utama dan tujuan " +                        
      541 -  "dari halaman-halaman inti sistem."                         
      542 -);                                                            
      450 +para("Aplikasi TaskFlow terdiri dari beberapa halaman yang ter
          +bagi dalam dua layout: layout publik (landing page, login, reg
          +istrasi) dan layout dashboard (dashboard, boards, kanban board
          +, analytics, activities, profile). Perancangan antarmuka berik
          +ut mendeskripsikan komponen utama dan tujuan dari halaman-hala
          +man inti sistem.");                                           
      451  
      452  h3("4.5.1 Halaman Registrasi");
      545 -para(                                                         
      546 -  "Halaman registrasi (/register) bertujuan menyediakan formul
          -ir bagi pengguna baru untuk membuat akun. " +                 
      547 -  "Komponen utama: (1) kolom nama tampilan, (2) kolom email, (
          -3) kolom kata sandi, (4) kolom konfirmasi kata sandi, " +     
      548 -  "(5) tombol Daftar, dan (6) tautan ke halaman login. Rancang
          -an menampilkan formulir terpusat menggunakan AuthCard " +     
      549 -  "component dengan validasi langsung di bawah kolom yang bers
          -angkutan. Halaman menggunakan layout publik dan " +           
      550 -  "dilindungi middleware guest (redirect ke /dashboard jika su
          -dah login)."                                                  
      551 -);                                                            
      552 -placeholder("[Gambar 4.9 Rancangan Halaman Registrasi — sisipk
          -an wireframe di sini]");                                      
      453 +para("Halaman registrasi (/register) bertujuan menyediakan for
          +mulir bagi pengguna baru untuk membuat akun. Komponen utama: (
          +1) kolom nama tampilan, (2) kolom email, (3) kolom kata sandi,
          + (4) kolom konfirmasi kata sandi, (5) tombol Daftar, dan (6) t
          +autan ke halaman login. Rancangan menampilkan formulir terpusa
          +t menggunakan AuthCard component dengan validasi langsung di b
          +awah kolom yang bersangkutan. Halaman menggunakan layout publi
          +k dan dilindungi middleware guest.");                         
      454 +italicNote("[Gambar 4.9 Rancangan Halaman Registrasi — sisipka
          +n wireframe di sini]");                                       
      455  
      456  h3("4.5.2 Halaman Login");
      555 -para(                                                         
      556 -  "Halaman login (/login) bertujuan mengautentikasi pengguna y
          -ang sudah memiliki akun. " +                                  
      557 -  "Komponen utama: (1) kolom email, (2) kolom kata sandi, (3) 
          -tombol Masuk, " +                                             
      558 -  "(4) tombol Login dengan Google (GoogleSignInButton yang men
          -garah ke GET /auth/google), " +                               
      559 -  "dan (5) tautan ke halaman registrasi. Dua opsi autentikasi 
          -dipisahkan secara visual dengan pembatas 'atau'. " +          
      560 -  "Halaman menggunakan layout publik dan dilindungi middleware
          - guest."                                                      
      561 -);                                                            
      562 -placeholder("[Gambar 4.10 Rancangan Halaman Login — sisipkan w
          -ireframe di sini]");                                          
      457 +para("Halaman login (/login) bertujuan mengautentikasi penggun
          +a. Komponen utama: (1) kolom email, (2) kolom kata sandi, (3) 
          +tombol Masuk, (4) tombol Login dengan Google (GET /auth/google
          +), dan (5) tautan ke halaman registrasi. Dua opsi autentikasi 
          +dipisahkan secara visual dengan pembatas 'atau'. Halaman mengg
          +unakan layout publik dan dilindungi middleware guest.");      
      458 +italicNote("[Gambar 4.10 Rancangan Halaman Login — sisipkan wi
          +reframe di sini]");                                           
      459  
      460  h3("4.5.3 Halaman Workspace");
      565 -para(                                                         
      566 -  "Halaman Workspace (/boards) menampilkan seluruh Board milik
          - pengguna. " +                                                
      567 -  "Komponen utama: (1) AppSidebar yang dapat dilipat (collapsi
          -ble) di sisi kiri berisi navigasi ke " +                      
      568 -  "dashboard, boards, analytics, activities, dan profile; (2) 
          -header dengan tombol New board; " +                           
      569 -  "(3) kolom pencarian Board berdasarkan nama; (4) informasi j
          -umlah Board; " +                                              
      570 -  "(5) BoardGrid berisi BoardCard dengan nama Board dan aksi e
          -dit/hapus; serta " +                                          
      571 -  "(6) modal CreateBoardModal, EditBoardModal, dan DeleteBoard
          -Dialog. " +                                                   
      572 -  "Board diurutkan berdasarkan waktu pembaruan terbaru (sorted
          -ByUpdated). " +                                               
      573 -  "Halaman ini dilindungi middleware auth dan menggunakan layo
          -ut dashboard."                                                
      574 -);                                                            
      575 -placeholder("[Gambar 4.11 Rancangan Halaman Workspace — sisipk
          -an wireframe di sini]");                                      
      461 +para("Halaman Workspace (/boards) menampilkan seluruh Board mi
          +lik pengguna. Komponen utama: (1) AppSidebar collapsible di si
          +si kiri, (2) header dengan tombol New board, (3) kolom pencari
          +an Board berdasarkan nama, (4) BoardGrid berisi BoardCard deng
          +an aksi edit/hapus, dan (5) modal CreateBoardModal, EditBoardM
          +odal, DeleteBoardDialog. Board diurutkan berdasarkan waktu pem
          +baruan terbaru.");                                            
      462 +italicNote("[Gambar 4.11 Rancangan Halaman Workspace — sisipka
          +n wireframe di sini]");                                       
      463  
      464  h3("4.5.4 Halaman Kanban Board");
      578 -para(                                                         
      579 -  "Halaman Kanban Board (/boards/:id) adalah antarmuka utama a
          -plikasi yang menampilkan tugas " +                            
      580 -  "pada Board aktif secara visual. Komponen utama: (1) header 
          -Board dengan nama, jumlah kolom/tugas, " +                    
      581 -  "dan menu aksi (rename, delete); (2) kolom-kolom status yang
          - tersusun horizontal dan dapat di-scroll, " +                 
      582 -  "ditampilkan sebagai ColumnCard yang memuat TaskCard-TaskCar
          -d; " +                                                        
      583 -  "(3) TaskCard berisi judul, badge prioritas, dan tenggat wak
          -tu; " +                                                       
      584 -  "(4) tombol tambah tugas pada setiap kolom; " +             
      585 -  "(5) tombol New column di akhir daftar untuk menambah kolom 
          -baru; " +                                                     
      586 -  "(6) ColumnFormModal untuk create/edit kolom, DeleteColumnDi
          -alog untuk hapus kolom, " +                                   
      587 -  "dan TaskModal untuk create/edit/delete tugas. " +          
      588 -  "Drag and drop kolom menggunakan drag handle (column-drag-ha
          -ndle) dan panggil POST /columns/:id/reorder. " +              
      589 -  "Drag and drop tugas antar kolom memanggil POST /tasks/:id/m
          -ove; dalam kolom memanggil POST /tasks/:id/reorder."          
      590 -);                                                            
      591 -placeholder("[Gambar 4.12 Rancangan Halaman Kanban Board — sis
          -ipkan wireframe di sini]");                                   
      465 +para("Halaman Kanban Board (/boards/:id) adalah antarmuka utam
          +a yang menampilkan tugas pada Board aktif. Komponen utama: (1)
          + header Board dengan nama dan menu aksi, (2) kolom-kolom statu
          +s horizontal scrollable sebagai ColumnCard, (3) TaskCard beris
          +i judul, badge prioritas, tenggat waktu, (4) tombol tambah tug
          +as per kolom, (5) tombol New column, dan (6) modal TaskModal, 
          +ColumnFormModal, DeleteColumnDialog. Kolom dan tugas dapat di-
          +reorder melalui drag and drop.");                             
      466 +italicNote("[Gambar 4.12 Rancangan Halaman Kanban Board — sisi
          +pkan wireframe di sini]");                                    
      467  
      468  h3("4.5.5 Form Manajemen Tugas");
      594 -para(                                                         
      595 -  "Form manajemen tugas ditampilkan melalui TaskModal (modal o
          -verlay di atas Kanban Board) " +                              
      596 -  "untuk dua tujuan: membuat tugas baru dan mengedit tugas yan
          -g sudah ada. " +                                              
      597 -  "Komponen utama: (1) header modal berisi nama kolom target s
          -ebagai konteks; " +                                           
      598 -  "(2) kolom judul (wajib, max 200 karakter); " +             
      599 -  "(3) area teks deskripsi (opsional, max 2000 karakter); " + 
      600 -  "(4) pemilih prioritas (Low, Medium, High) melalui AppSelect
          -; " +                                                         
      601 -  "(5) pemilih tenggat waktu (opsional) berupa date-time input
          -; " +                                                         
      602 -  "(6) tombol Simpan dan Batal; serta " +                     
      603 -  "(7) tombol Hapus tugas yang hanya muncul pada mode edit. " 
          -+                                                             
      604 -  "Pada mode edit, nilai awal formulir diisi dari data tugas y
          -ang dibuka."                                                  
      605 -);                                                            
      606 -placeholder("[Gambar 4.13 Rancangan Form Manajemen Tugas — sis
          -ipkan wireframe di sini]");                                   
      469 +para("Form manajemen tugas ditampilkan melalui TaskModal (over
          +lay di atas Kanban Board). Komponen utama: (1) header modal be
          +risi nama kolom target, (2) kolom judul (wajib, max 200 karakt
          +er), (3) area teks deskripsi (opsional, max 2000 karakter), (4
          +) pemilih prioritas (AppSelect: Low/Medium/High), (5) pemilih 
          +tenggat waktu, (6) tombol Simpan dan Batal, serta (7) tombol H
          +apus pada mode edit. Nilai awal formulir diisi dari data tugas
          + yang dibuka pada mode edit.");                               
      470 +italicNote("[Gambar 4.13 Rancangan Form Manajemen Tugas — sisi
          +pkan wireframe di sini]");                                    
      471  
      608 -// ─── Finalize ──────────────────────────────────────────────
          -───────────────────                                           
      472  doc.end();
      610 -stream.on("finish", () => console.log(`✓ PDF saved → ${OUTPUT}
          -`));                                                          
      611 -stream.on("error", (e) => { console.error(e); process.exit(1);
          - });                                                          
      473 +console.log(`✓ PDF saved → ${pdfPath}`);                      

● Sekarang jalankan kedua generator:

  Listed 1 directory, ran 2 shell commands (ctrl+o to expand)
● Kedua file berhasil diperbarui dengan semua diagram ter-embed:

  - DOCX: 432K (sebelumnya 27K — naik signifikan karena 9 gambar)
  - PDF: 567K (sebelumnya 43K — sama, semua gambar ter-embed)

  Semua 9 diagram UML sudah masuk ke dalam dokumen:
  - Gambar 4.1 — Use Case Diagram
  - Gambar 4.2 — Activity Diagram Registrasi
  - Gambar 4.3 — Activity Diagram Login
  - Gambar 4.4 — Activity Diagram Kelola Workspace
  - Gambar 4.5 — Activity Diagram Kelola Tugas
  - Gambar 4.6a — Activity Diagram Move (antar kolom)
  - Gambar 4.6b — Activity Diagram Reorder (dalam kolom)
  - Gambar 4.7 — Class Diagram
  - Gambar 4.8 — ERD

  Catatan: Bagian 4.5 (Perancangan Antarmuka) masih memiliki placeholder untuk
  wireframe halaman (4.9–4.13) karena wireframe UI belum ada. Placeholder
  tersebut bisa diganti dengan screenshot atau gambar wireframe saat tersedia.

✻ Worked for 18m 1s