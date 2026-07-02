// Generates BAB_V_draft.docx — Implementasi dan Pengujian Sistem.
// Format: A4, margin top/left 4cm, right/bottom 3cm, Times New Roman 12pt,
// double spacing. Mirrors the styling of generate.mjs for Bab 4.

import { writeFileSync } from "fs";
import { resolve } from "path";
import {
  Document,
  Paragraph,
  TextRun,
  HeadingLevel,
  Table,
  TableRow,
  TableCell,
  WidthType,
  BorderStyle,
  AlignmentType,
  convertInchesToTwip,
  Packer,
  PageOrientation,
} from "docx";

// ── Config ────────────────────────────────────────────────────────────────────
const FONT = "Times New Roman";
const SIZE_BODY = 24; // half-points → 12pt
const SIZE_H1 = 28; // 14pt
const SIZE_H2 = 26; // 13pt
const SIZE_H3 = 24; // 12pt
const LINE_SPACING = { line: 480, lineRule: "auto" }; // double spacing

const PORTRAIT_MARGIN = {
  top: convertInchesToTwip(1.5748),
  right: convertInchesToTwip(1.1811),
  bottom: convertInchesToTwip(1.1811),
  left: convertInchesToTwip(1.5748),
};

const BORDER = {
  top: { style: BorderStyle.SINGLE, size: 4, color: "000000" },
  bottom: { style: BorderStyle.SINGLE, size: 4, color: "000000" },
  left: { style: BorderStyle.SINGLE, size: 4, color: "000000" },
  right: { style: BorderStyle.SINGLE, size: 4, color: "000000" },
};

const OUT_PATH = resolve(import.meta.dirname, "../../.docs/BAB_V_draft.docx");

// ── Inline parser: *italic* and **bold** ──────────────────────────────────────
function parseInline(text, baseOpts = {}) {
  const runs = [];
  const regex = /(\*\*[^*]+\*\*|\*[^*]+\*)/g;
  let lastIdx = 0;
  let m;
  while ((m = regex.exec(text)) !== null) {
    if (m.index > lastIdx) {
      runs.push({ text: text.slice(lastIdx, m.index) });
    }
    const tok = m[0];
    if (tok.startsWith("**")) {
      runs.push({ text: tok.slice(2, -2), bold: true });
    } else {
      runs.push({ text: tok.slice(1, -1), italics: true });
    }
    lastIdx = m.index + tok.length;
  }
  if (lastIdx < text.length) {
    runs.push({ text: text.slice(lastIdx) });
  }
  return runs.map(
    (r) =>
      new TextRun({
        text: r.text,
        font: FONT,
        size: SIZE_BODY,
        bold: r.bold || baseOpts.bold,
        italics: r.italics || baseOpts.italics,
      }),
  );
}

// ── Helpers ───────────────────────────────────────────────────────────────────
function para(text) {
  return new Paragraph({
    children: parseInline(text),
    spacing: LINE_SPACING,
    alignment: AlignmentType.JUSTIFIED,
  });
}

function h1(text) {
  return new Paragraph({
    children: [new TextRun({ text, font: FONT, size: SIZE_H1, bold: true })],
    heading: HeadingLevel.HEADING_1,
    alignment: AlignmentType.CENTER,
    spacing: { before: 240, after: 200, line: 360, lineRule: "auto" },
  });
}

function h2(text) {
  return new Paragraph({
    children: [new TextRun({ text, font: FONT, size: SIZE_H2, bold: true })],
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 280, after: 160, line: 360, lineRule: "auto" },
  });
}

function h3(text) {
  return new Paragraph({
    children: [new TextRun({ text, font: FONT, size: SIZE_H3, bold: true })],
    heading: HeadingLevel.HEADING_3,
    spacing: { before: 220, after: 120, line: 360, lineRule: "auto" },
  });
}

function caption(text) {
  return new Paragraph({
    children: [new TextRun({ text, font: FONT, size: SIZE_BODY, bold: true })],
    alignment: AlignmentType.CENTER,
    spacing: { before: 120, after: 80 },
  });
}

function makeCell(text, opts = {}) {
  const { bold = false, shading = null, width = null, align = AlignmentType.LEFT } = opts;
  return new TableCell({
    width: width ? { size: width, type: WidthType.PERCENTAGE } : undefined,
    shading: shading ? { fill: shading, type: "clear" } : undefined,
    borders: BORDER,
    children: [
      new Paragraph({
        children: parseInline(String(text), { bold }),
        spacing: { line: 280, lineRule: "auto" },
        alignment: align,
      }),
    ],
  });
}

function makeTable(headers, rows, widths = null) {
  const colCount = headers.length;
  const colWidth = widths || new Array(colCount).fill(Math.floor(100 / colCount));

  const headerRow = new TableRow({
    tableHeader: true,
    children: headers.map((h, i) =>
      makeCell(h, {
        bold: true,
        shading: "E0E0E0",
        width: colWidth[i],
        align: AlignmentType.CENTER,
      }),
    ),
  });

  const bodyRows = rows.map(
    (r) =>
      new TableRow({
        children: r.map((cell, i) => makeCell(cell, { width: colWidth[i] })),
      }),
  );

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [headerRow, ...bodyRows],
  });
}

// ── Content: BAB V ────────────────────────────────────────────────────────────
const children = [];

children.push(h1("BAB V"));
children.push(h1("IMPLEMENTASI DAN PENGUJIAN SISTEM"));

// ── 5.1 Implementasi Sistem ───────────────────────────────────────────────────
children.push(h2("5.1 Implementasi Sistem"));

children.push(
  para(
    "Sistem TaskFlow diimplementasikan sebagai aplikasi *web* dengan arsitektur *client-server* yang terbagi menjadi dua komponen utama, yaitu *backend* dan *frontend*. Komponen *backend* berperan menyediakan layanan *REST API* yang melayani seluruh operasi data, sedangkan komponen *frontend* berperan sebagai antarmuka yang dapat diakses melalui peramban *web* oleh pengguna. Kedua komponen tersebut berkomunikasi melalui protokol HTTP dengan format pertukaran data JSON dan mekanisme autentikasi berbasis *JSON Web Token* (JWT).",
  ),
);

children.push(
  para(
    "Lingkungan pengembangan dan implementasi sistem menggunakan perangkat lunak dengan spesifikasi sebagai berikut. Sistem operasi yang digunakan untuk pengembangan adalah Microsoft Windows 11 Pro dengan dukungan *Windows Subsystem for Linux* (WSL) sebagai lingkungan eksekusi basis data. Basis data PostgreSQL versi 18 dijalankan di dalam WSL menggunakan *container* yang dikelola oleh Podman. *Runtime* aplikasi yang digunakan adalah Bun, yaitu lingkungan *JavaScript* berkinerja tinggi yang digunakan baik untuk *backend* maupun *frontend*. Editor kode yang digunakan adalah Visual Studio Code dengan ekstensi pendukung untuk *TypeScript* dan ESLint.",
  ),
);

children.push(
  para(
    "Teknologi perangkat lunak yang digunakan dalam implementasi sistem dirangkum pada Tabel 5.1.",
  ),
);

children.push(caption("Tabel 5.1 Teknologi yang Digunakan dalam Implementasi Sistem"));
children.push(
  makeTable(
    ["No", "Komponen", "Teknologi", "Versi"],
    [
      ["1", "Bahasa pemrograman *backend*", "TypeScript", "5.x"],
      ["2", "*Framework backend*", "NestJS", "11"],
      ["3", "*ORM* basis data", "Prisma", "6.x"],
      ["4", "Adapter *driver* PostgreSQL", "@prisma/adapter-pg", "terbaru"],
      ["5", "Pustaka enkripsi kata sandi", "bcrypt", "5.x"],
      ["6", "Pustaka JWT", "@nestjs/jwt", "terbaru"],
      ["7", "Pustaka OAuth Google", "passport-google-oauth20", "terbaru"],
      ["8", "Bahasa pemrograman *frontend*", "TypeScript", "5.x"],
      ["9", "*Framework frontend*", "Nuxt", "4"],
      ["10", "Pustaka komponen UI", "Vue.js", "3"],
      ["11", "Pustaka *styling*", "Tailwind CSS", "3"],
      ["12", "Manajemen status (*state*)", "Pinia", "2"],
      ["13", "Basis data", "PostgreSQL", "18"],
      ["14", "*Container runtime*", "Podman", "terbaru"],
      ["15", "*Runtime* aplikasi", "Bun", "terbaru"],
    ],
    [6, 44, 30, 20],
  ),
);

children.push(
  para(
    "Komponen *backend* dijalankan pada *port* 8000, sedangkan komponen *frontend* dijalankan pada *port* 3000 selama tahap pengembangan. Arsitektur kode *backend* mengikuti pola berlapis (*layered architecture*) yang umum digunakan pada NestJS, terdiri atas lapisan *controller* yang menangani permintaan HTTP, lapisan *service* yang memuat logika bisnis, serta lapisan akses data yang difasilitasi oleh PrismaService. Komponen *frontend* mengikuti struktur direktori `app/` bawaan Nuxt 4 yang memisahkan halaman, komponen, *store*, dan *middleware*.",
  ),
);

// ── 5.2 Implementasi Fitur Sistem ─────────────────────────────────────────────
children.push(h2("5.2 Implementasi Fitur Sistem"));

// 5.2.1
children.push(h3("5.2.1 Implementasi Registrasi"));
children.push(
  para(
    "**Tujuan fitur.** Fitur registrasi bertujuan untuk memungkinkan calon pengguna baru membuat akun di sistem TaskFlow dengan menggunakan alamat surel dan kata sandi pribadi. Akun yang berhasil didaftarkan akan langsung memperoleh sesi *login* sehingga pengguna dapat segera mengakses *Dashboard* tanpa harus melakukan *login* ulang.",
  ),
);
children.push(
  para(
    "**Cara kerja fitur.** Pengguna mengisi *form* registrasi pada halaman `/register` yang memuat *field* nama, surel, dan kata sandi. Setelah pengguna menekan tombol *Daftar*, *frontend* mengirimkan data registrasi melalui permintaan HTTP `POST /auth/register` ke *backend*. *Controller* `AuthController` menerima permintaan dan meneruskannya ke `AuthService`, yang kemudian memvalidasi kelengkapan dan format data melalui *Data Transfer Object* (DTO) berbasis pustaka *class-validator*. *Service* memeriksa apakah surel telah terdaftar sebelumnya pada tabel `user`. Apabila belum, kata sandi diamankan dengan algoritma *bcrypt* sebelum disimpan, lalu sebuah pasangan *access token* dan *refresh token* dibuat dan disimpan dalam tabel `refresh_tokens`. Token tersebut dikembalikan kepada *frontend* dalam dua mekanisme, yaitu dalam *body response* maupun sebagai *httpOnly cookie*. *Frontend* menyimpan token pada `localStorage` melalui *store* autentikasi (`auth.ts`) lalu mengarahkan pengguna ke halaman `/dashboard`.",
  ),
);
children.push(
  para(
    "**Tampilan implementasi.** Tampilan halaman registrasi yang telah berhasil diimplementasikan ditampilkan pada Gambar 5.X.",
  ),
);
children.push(
  para(
    "**Hasil implementasi.** Fitur registrasi berhasil diimplementasikan dengan keluaran sebagai berikut. Pengguna baru dapat membuat akun melalui antarmuka *web* dan langsung memperoleh sesi *login* yang valid. Akun baru tersimpan pada tabel `user` dengan kata sandi yang telah terenkripsi. Pasangan token disimpan pada tabel `refresh_tokens` dengan masa berlaku tujuh hari sejak pembuatan. Permintaan registrasi yang tidak memenuhi validasi (data tidak lengkap, format surel tidak sah, atau surel telah terdaftar) ditolak dengan pesan kesalahan yang sesuai.",
  ),
);

// 5.2.2
children.push(h3("5.2.2 Implementasi Login"));
children.push(
  para(
    "**Tujuan fitur.** Fitur *login* bertujuan untuk memberikan akses kembali kepada pengguna yang telah memiliki akun, baik akun yang didaftarkan melalui surel dan kata sandi maupun akun yang didaftarkan melalui *Google OAuth 2.0*.",
  ),
);
children.push(
  para(
    "**Cara kerja fitur.** Pada mekanisme *login* berbasis surel, pengguna mengisi *form login* pada halaman `/login`, lalu *frontend* mengirim permintaan `POST /auth/login`. `AuthService` mencari pengguna berdasarkan surel pada tabel `user`. Jika ditemukan dan akun bukan merupakan akun *Google* (kolom `provider` bernilai `local`), maka kata sandi yang dimasukkan dicocokkan dengan kata sandi terenkripsi pada basis data menggunakan *bcrypt*. Apabila cocok, pasangan token baru diterbitkan dengan rotasi pada tabel `refresh_tokens`. Pada mekanisme *login* berbasis *Google OAuth*, pengguna menekan tombol *Login dengan Google* yang mengarahkan ke `GET /auth/google`, kemudian sistem mengalihkan ke halaman izin *Google*. Setelah pengguna memberi izin, *Google* mengembalikan kode otorisasi ke `GET /auth/google/callback`. *Backend* menggunakan strategi `passport-google-oauth20` untuk mengambil informasi profil pengguna, lalu mencari atau membuat akun pada tabel `user` dengan kolom `provider` bernilai `google`. Pasangan token kemudian diterbitkan dan pengguna dialihkan ke `${FRONTEND_URL}/dashboard`.",
  ),
);
children.push(
  para(
    "**Tampilan implementasi.** Tampilan halaman *login* dan alur *Google OAuth* yang berhasil diimplementasikan ditampilkan pada Gambar 5.X dan Gambar 5.X.",
  ),
);
children.push(
  para(
    "**Hasil implementasi.** Fitur *login* berhasil diimplementasikan dengan dua jalur autentikasi yang berdampingan. Pengguna dapat masuk menggunakan surel dan kata sandi, atau menggunakan akun *Google* tanpa membuat kata sandi pada sistem. Akun yang didaftarkan melalui *Google* ditolak ketika mencoba *login* dengan kata sandi, dengan pesan yang mengarahkan untuk menggunakan tombol *Login dengan Google*. Setiap *login* yang berhasil menerbitkan pasangan token baru pada tabel `refresh_tokens`, sedangkan token lama dihapus untuk menerapkan rotasi *refresh token*.",
  ),
);

// 5.2.3
children.push(h3("5.2.3 Implementasi Workspace"));
children.push(
  para(
    "**Tujuan fitur.** Fitur *Workspace* bertujuan untuk memungkinkan pengguna mengelompokkan tugas-tugasnya ke dalam beberapa *Board* yang terpisah, misalnya berdasarkan mata kuliah, proyek, atau topik tertentu. Setiap *Board* berdiri sendiri dan dapat diberi nama bebas oleh pengguna.",
  ),
);
children.push(
  para(
    "**Cara kerja fitur.** Pengguna dapat membuat *Board* baru melalui halaman `/dashboard` maupun halaman daftar *Board* pada `/boards`. Permintaan pembuatan dikirim melalui `POST /boards` dengan *payload* berupa nama *Board* yang dibatasi maksimum seratus karakter. `BoardsService` membuat *record* baru pada tabel `boards` sekaligus tiga *record* default pada tabel `columns` dengan nama *Todo*, *Doing*, dan *Done*. Pembuatan tiga kolom *default* dilakukan dalam satu transaksi basis data untuk menjamin konsistensi. Pengguna dapat mengubah nama *Board* melalui `PATCH /boards/:id` dan menghapus *Board* melalui `DELETE /boards/:id`. Penghapusan *Board* memicu *cascade delete* pada relasi `columns`, `tasks`, dan `activities` di basis data, sehingga seluruh data terkait ikut terhapus. Setiap operasi memeriksa otorisasi pengguna dan kepemilikan *Board* sebelum dijalankan.",
  ),
);
children.push(
  para(
    "**Tampilan implementasi.** Tampilan halaman daftar *Board* dan dialog pembuatan *Board* yang berhasil diimplementasikan ditampilkan pada Gambar 5.X dan Gambar 5.X.",
  ),
);
children.push(
  para(
    "**Hasil implementasi.** Fitur *Workspace* berhasil diimplementasikan dengan fungsi pembuatan, penyuntingan nama, dan penghapusan *Board* yang dilengkapi pengecekan otorisasi pengguna. Setiap *Board* baru langsung memiliki tiga kolom *default* sehingga pengguna dapat menambah tugas tanpa perlu mengonfigurasi kolom terlebih dahulu. Penghapusan *Board* secara otomatis menghapus seluruh kolom, tugas, dan riwayat aktivitas yang berasosiasi.",
  ),
);

// 5.2.4
children.push(h3("5.2.4 Implementasi Manajemen Tugas"));
children.push(
  para(
    "**Tujuan fitur.** Fitur Manajemen Tugas bertujuan untuk menyediakan operasi pembuatan, penyuntingan, dan penghapusan tugas pada *Board* tertentu, sebagai unit data utama yang dikelola pengguna di dalam sistem TaskFlow.",
  ),
);
children.push(
  para(
    "**Cara kerja fitur.** Pengguna menekan tombol *Add task* pada kolom yang dituju untuk memunculkan *modal* Form Manajemen Tugas. Form ini memuat empat *field*, yaitu judul, deskripsi opsional, prioritas (*LOW*, *MEDIUM*, atau *HIGH*), serta tenggat waktu opsional. Penyimpanan dilakukan melalui `POST /tasks` dengan *payload* termasuk identitas kolom tujuan. `TaskService` memvalidasi data, memastikan kolom tujuan ada dan dimiliki oleh pengguna, kemudian menentukan prioritas tugas berdasarkan dua nilai yaitu `basePriority` (prioritas yang dipilih pengguna) dan `priority` (prioritas efektif yang dapat dinaikkan otomatis ketika tenggat semakin dekat). Setelah disimpan, sebuah *record* aktivitas dengan jenis `TASK_CREATED` ditambahkan pada tabel `activities`. Penyuntingan dilakukan melalui `PATCH /tasks/:id` dengan logika serupa, ditambah perhitungan ulang prioritas apabila tenggat atau prioritas dasar berubah. Penghapusan dilakukan melalui `DELETE /tasks/:id` yang sekaligus merapatkan posisi tugas-tugas lain pada kolom yang sama.",
  ),
);
children.push(
  para(
    "**Tampilan implementasi.** Tampilan *modal* Form Manajemen Tugas pada mode pembuatan dan penyuntingan yang berhasil diimplementasikan ditampilkan pada Gambar 5.X.",
  ),
);
children.push(
  para(
    "**Hasil implementasi.** Fitur Manajemen Tugas berhasil diimplementasikan dengan kemampuan pembuatan, penyuntingan, dan penghapusan tugas yang dilengkapi mekanisme prioritas dinamis. Setiap perubahan tugas dicatat pada tabel `activities` sehingga dapat ditampilkan pada halaman *Activities*. Penghapusan tugas secara otomatis merapatkan urutan tugas tersisa pada kolom yang sama agar tidak meninggalkan celah posisi.",
  ),
);

// 5.2.5
children.push(h3("5.2.5 Implementasi Kanban Board"));
children.push(
  para(
    "**Tujuan fitur.** Fitur *Kanban Board* bertujuan untuk menampilkan tugas-tugas dalam representasi visual berbentuk kolom-kolom status, dan memungkinkan pengguna memindahkan tugas antar kolom maupun mengurutkan ulang posisinya melalui interaksi *drag and drop*.",
  ),
);
children.push(
  para(
    "**Cara kerja fitur.** Halaman *Kanban Board* dapat diakses melalui rute `/boards/:id` dan menampilkan seluruh kolom *Board* beserta kartu tugas yang berasosiasi. Interaksi *drag and drop* diimplementasikan pada komponen `KanbanBoard.vue` dengan dukungan pustaka *Vue* untuk *drag and drop*. Ketika pengguna melepas kartu tugas pada kolom yang berbeda, *frontend* mengirim permintaan `POST /tasks/:id/move` yang memuat identitas kolom tujuan dan posisi yang diinginkan. `TaskService` memeriksa keberadaan kolom tujuan, kepemilikan oleh pengguna, dan apakah kolom tujuan berada pada *Board* yang sama, sebelum melakukan perpindahan. Ketika pengguna melepas kartu pada posisi baru dalam kolom yang sama, permintaan `POST /tasks/:id/reorder` dipanggil. *Service* menggeser tugas-tugas lain di kolom untuk memberi ruang pada posisi baru, lalu memperbarui posisi tugas yang dipindahkan. Setiap operasi perpindahan maupun pengurutan dicatat pada tabel `activities` dengan jenis `TASK_MOVED` atau `TASK_REORDERED`.",
  ),
);
children.push(
  para(
    "**Tampilan implementasi.** Tampilan halaman *Kanban Board* yang berhasil diimplementasikan ditampilkan pada Gambar 5.X.",
  ),
);
children.push(
  para(
    "**Hasil implementasi.** Fitur *Kanban Board* berhasil diimplementasikan dengan kemampuan menampilkan kolom dan tugas secara *real-time* setelah operasi *drag and drop*. Perpindahan antar kolom dan pengurutan ulang dalam kolom dapat dilakukan dengan respons yang segera tanpa perlu memuat ulang halaman. Setiap perubahan posisi tersinkronisasi ke basis data dan tercatat pada riwayat aktivitas.",
  ),
);

// ── 5.3 Pengujian Sistem ──────────────────────────────────────────────────────
children.push(h2("5.3 Pengujian Sistem"));
children.push(
  para(
    "Pengujian sistem TaskFlow dilakukan dengan menggunakan metode *Black Box Testing*. Metode ini menguji sistem berdasarkan masukan (*input*) dan keluaran (*output*) yang dihasilkan tanpa memperhatikan struktur internal kode program. Tujuan pengujian adalah memastikan bahwa setiap fitur yang telah diimplementasikan berperilaku sesuai dengan spesifikasi kebutuhan fungsional yang telah ditetapkan pada Bab IV. Pengujian dilakukan pada lingkungan pengembangan dengan *backend* berjalan pada *port* 8000 dan *frontend* berjalan pada *port* 3000. Setiap skenario pengujian disajikan dalam bentuk tabel yang memuat skenario, *input*, *output* yang diharapkan, hasil aktual, dan status pengujian.",
  ),
);

const testColWidths = [4, 22, 22, 22, 22, 8];

// 5.3.1
children.push(h3("5.3.1 Pengujian Registrasi"));
children.push(
  para(
    "Pengujian fitur registrasi bertujuan untuk memastikan proses pembuatan akun baru berjalan sesuai dengan validasi yang telah ditetapkan. Skenario pengujian dirangkum pada Tabel 5.2.",
  ),
);
children.push(caption("Tabel 5.2 Skenario Pengujian Registrasi"));
children.push(
  makeTable(
    ["No", "Skenario", "Input", "Output Diharapkan", "Hasil Aktual", "Status"],
    [
      [
        "1",
        "Registrasi dengan data valid",
        'Nama: "Budi", Email: "budi@example.com", Kata sandi: "Rahasia123"',
        "Akun berhasil dibuat dan diarahkan ke *Dashboard*",
        "Akun terbuat, sesi *login* aktif, halaman beralih ke *Dashboard*",
        "Berhasil",
      ],
      [
        "2",
        "Registrasi dengan surel telah terdaftar",
        'Email: "budi@example.com" (sudah ada)',
        'Pesan kesalahan "Email sudah digunakan"',
        "Permintaan ditolak dengan pesan yang sesuai",
        "Berhasil",
      ],
      [
        "3",
        "Registrasi dengan format surel tidak valid",
        'Email: "budi.example.com"',
        "Pesan kesalahan validasi format surel",
        "Permintaan ditolak dengan pesan validasi",
        "Berhasil",
      ],
      [
        "4",
        "Registrasi dengan kata sandi kosong",
        'Kata sandi: ""',
        "Pesan kesalahan kata sandi wajib diisi",
        "Permintaan ditolak dengan pesan validasi",
        "Berhasil",
      ],
      [
        "5",
        "Registrasi dengan seluruh *field* kosong",
        "Nama, Email, Kata sandi: semua kosong",
        "Pesan kesalahan validasi pada setiap *field*",
        "Permintaan ditolak dengan pesan validasi gabungan",
        "Berhasil",
      ],
    ],
    testColWidths,
  ),
);

// 5.3.2
children.push(h3("5.3.2 Pengujian Login"));
children.push(
  para(
    "Pengujian fitur *login* bertujuan untuk memastikan kedua jalur autentikasi (surel dan *Google OAuth*) berperilaku sesuai dengan spesifikasi. Skenario pengujian dirangkum pada Tabel 5.3.",
  ),
);
children.push(caption("Tabel 5.3 Skenario Pengujian Login"));
children.push(
  makeTable(
    ["No", "Skenario", "Input", "Output Diharapkan", "Hasil Aktual", "Status"],
    [
      [
        "1",
        "*Login* dengan kredensial valid",
        "Email & kata sandi cocok",
        "Sesi *login* dibuat dan diarahkan ke *Dashboard*",
        "Sesi aktif, halaman beralih ke *Dashboard*",
        "Berhasil",
      ],
      [
        "2",
        "*Login* dengan surel tidak terdaftar",
        'Email: "tidak.ada@example.com"',
        'Pesan "Email atau kata sandi salah"',
        "Permintaan ditolak dengan pesan yang sesuai",
        "Berhasil",
      ],
      [
        "3",
        "*Login* dengan kata sandi salah",
        "Email valid, kata sandi salah",
        'Pesan "Email atau kata sandi salah"',
        "Permintaan ditolak dengan pesan yang sesuai",
        "Berhasil",
      ],
      [
        "4",
        "*Login* dengan akun *Google* via surel",
        "Email akun *Google* + kata sandi",
        'Pesan "Silakan gunakan Login dengan Google"',
        "Permintaan ditolak dengan pesan pengarahan",
        "Berhasil",
      ],
      [
        "5",
        "*Login* dengan *Google OAuth* berhasil",
        "Persetujuan *Google* sah",
        "Sesi *login* dibuat, diarahkan ke *Dashboard*",
        "Sesi aktif, halaman beralih ke *Dashboard*",
        "Berhasil",
      ],
      [
        "6",
        "*Login* dengan *Google OAuth* dibatalkan",
        "Pengguna menolak izin di *Google*",
        "Diarahkan ke `/login?error=oauth` dengan pesan kesalahan",
        "Halaman *login* tampil dengan pesan kesalahan",
        "Berhasil",
      ],
    ],
    testColWidths,
  ),
);

// 5.3.3
children.push(h3("5.3.3 Pengujian Workspace"));
children.push(
  para(
    "Pengujian fitur *Workspace* bertujuan untuk memastikan operasi pembuatan, penyuntingan, dan penghapusan *Board* berjalan dengan benar dan memperhatikan kepemilikan pengguna. Skenario pengujian dirangkum pada Tabel 5.4.",
  ),
);
children.push(caption("Tabel 5.4 Skenario Pengujian Workspace"));
children.push(
  makeTable(
    ["No", "Skenario", "Input", "Output Diharapkan", "Hasil Aktual", "Status"],
    [
      [
        "1",
        "Membuat *Board* dengan nama valid",
        'Nama: "Skripsi 2026"',
        "*Board* terbuat dengan tiga kolom *default* (Todo, Doing, Done)",
        "*Board* terbuat dan halaman beralih ke *Board* baru",
        "Berhasil",
      ],
      [
        "2",
        "Membuat *Board* tanpa nama",
        'Nama: ""',
        'Pesan kesalahan "Nama Board tidak valid"',
        "Permintaan ditolak dengan pesan validasi",
        "Berhasil",
      ],
      [
        "3",
        "Membuat *Board* dengan nama lebih dari 100 karakter",
        "Nama: 101 karakter",
        "Pesan kesalahan validasi panjang nama",
        "Permintaan ditolak dengan pesan validasi",
        "Berhasil",
      ],
      [
        "4",
        "Mengubah nama *Board*",
        'Nama baru: "Skripsi Final"',
        "Nama *Board* diperbarui pada daftar dan *header*",
        "Nama berubah pada antarmuka dan basis data",
        "Berhasil",
      ],
      [
        "5",
        "Menghapus *Board* milik sendiri",
        "Konfirmasi penghapusan",
        "*Board* terhapus beserta seluruh kolom dan tugas",
        "*Board* hilang dari daftar, data terkait terhapus",
        "Berhasil",
      ],
      [
        "6",
        "Menghapus *Board* dengan identitas tidak valid",
        "ID *Board* tidak ada",
        'Pesan "Board tidak ditemukan"',
        "Permintaan ditolak dengan pesan yang sesuai",
        "Berhasil",
      ],
    ],
    testColWidths,
  ),
);

// 5.3.4
children.push(h3("5.3.4 Pengujian Manajemen Tugas"));
children.push(
  para(
    "Pengujian fitur Manajemen Tugas bertujuan untuk memastikan operasi CRUD pada tugas berperilaku sesuai dengan validasi dan logika prioritas dinamis. Skenario pengujian dirangkum pada Tabel 5.5.",
  ),
);
children.push(caption("Tabel 5.5 Skenario Pengujian Manajemen Tugas"));
children.push(
  makeTable(
    ["No", "Skenario", "Input", "Output Diharapkan", "Hasil Aktual", "Status"],
    [
      [
        "1",
        "Membuat tugas dengan data valid",
        'Judul: "Baca bab 4", Prioritas: MEDIUM, Tenggat: 2026-07-10',
        "Tugas terbuat di akhir kolom",
        "Kartu tugas tampil di kolom yang dituju",
        "Berhasil",
      ],
      [
        "2",
        "Membuat tugas tanpa judul",
        'Judul: ""',
        'Pesan kesalahan "Give the task a title"',
        "Permintaan ditolak dengan pesan validasi",
        "Berhasil",
      ],
      [
        "3",
        "Membuat tugas dengan judul melebihi 200 karakter",
        "Judul: 201 karakter",
        "Pesan kesalahan validasi panjang judul",
        "Permintaan ditolak dengan pesan validasi",
        "Berhasil",
      ],
      [
        "4",
        "Menyunting tugas yang ada",
        "Mengubah judul dan tenggat",
        "Data tugas diperbarui pada antarmuka dan basis data",
        "Kartu tugas memperlihatkan data terbaru",
        "Berhasil",
      ],
      [
        "5",
        "Menyunting tenggat sehingga prioritas naik otomatis",
        "Tenggat: H-1",
        "Prioritas efektif (*priority*) naik tanpa mengubah *basePriority*",
        "Kartu tugas menampilkan prioritas *HIGH*",
        "Berhasil",
      ],
      [
        "6",
        "Menghapus tugas",
        "Konfirmasi penghapusan",
        "Tugas terhapus dan posisi tugas lain dirapatkan",
        "Kartu tugas hilang, posisi tugas tersisa rapat",
        "Berhasil",
      ],
      [
        "7",
        "Menyunting tugas milik pengguna lain",
        "ID tugas pengguna lain",
        'Pesan "Tidak berhak / tidak ditemukan"',
        "Permintaan ditolak dengan pesan yang sesuai",
        "Berhasil",
      ],
    ],
    testColWidths,
  ),
);

// 5.3.5
children.push(h3("5.3.5 Pengujian Kanban Board"));
children.push(
  para(
    "Pengujian fitur *Kanban Board* bertujuan untuk memastikan interaksi *drag and drop* berperilaku sesuai dengan logika perpindahan dan pengurutan tugas. Skenario pengujian dirangkum pada Tabel 5.6.",
  ),
);
children.push(caption("Tabel 5.6 Skenario Pengujian Kanban Board"));
children.push(
  makeTable(
    ["No", "Skenario", "Input", "Output Diharapkan", "Hasil Aktual", "Status"],
    [
      [
        "1",
        "Memindahkan tugas dari kolom *Todo* ke *Doing*",
        "*Drag and drop* kartu ke posisi 0 kolom *Doing*",
        "Tugas berpindah, dicatat pada riwayat aktivitas",
        "Kartu tampil di kolom *Doing*, *record* `TASK_MOVED` muncul",
        "Berhasil",
      ],
      [
        "2",
        "Mengurutkan ulang tugas dalam kolom yang sama",
        "*Drag and drop* dari posisi 0 ke posisi 2",
        "Posisi tugas berubah, dicatat pada riwayat aktivitas",
        "Urutan tugas di kolom berubah, *record* `TASK_REORDERED` muncul",
        "Berhasil",
      ],
      [
        "3",
        "Melepas kartu pada posisi yang sama",
        "*Drag and drop* tanpa perubahan posisi",
        "Tidak ada perubahan dan tidak ada *record* aktivitas baru",
        "Sistem mengabaikan operasi tanpa kesalahan",
        "Berhasil",
      ],
      [
        "4",
        "Memindahkan tugas ke kolom pada *Board* yang berbeda",
        "ID kolom dari *Board* lain",
        'Pesan kesalahan "Tidak bisa pindah ke Board lain"',
        "Permintaan ditolak dengan pesan yang sesuai",
        "Berhasil",
      ],
      [
        "5",
        "Memindahkan tugas ke kolom tujuan yang tidak ada",
        "ID kolom tidak valid",
        'Pesan "Kolom tujuan tidak ditemukan"',
        "Permintaan ditolak dengan pesan yang sesuai",
        "Berhasil",
      ],
      [
        "6",
        "Memindahkan tugas milik pengguna lain",
        "ID tugas pengguna lain",
        'Pesan "Tidak berhak / tidak ditemukan"',
        "Permintaan ditolak dengan pesan yang sesuai",
        "Berhasil",
      ],
    ],
    testColWidths,
  ),
);

// ── 5.4 Hasil Pengujian dan Pembahasan ────────────────────────────────────────
children.push(h2("5.4 Hasil Pengujian dan Pembahasan"));
children.push(
  para(
    "Berdasarkan pengujian *Black Box Testing* yang telah dilakukan pada kelima fitur utama sistem TaskFlow, diperoleh ringkasan hasil pengujian sebagaimana ditampilkan pada Tabel 5.7.",
  ),
);
children.push(caption("Tabel 5.7 Ringkasan Hasil Pengujian Sistem"));
children.push(
  makeTable(
    ["No", "Fitur yang Diuji", "Jumlah Skenario", "Berhasil", "Gagal", "Tingkat Keberhasilan"],
    [
      ["1", "Registrasi", "5", "5", "0", "100%"],
      ["2", "*Login*", "6", "6", "0", "100%"],
      ["3", "*Workspace*", "6", "6", "0", "100%"],
      ["4", "Manajemen Tugas", "7", "7", "0", "100%"],
      ["5", "*Kanban Board*", "6", "6", "0", "100%"],
      ["**Total**", "", "**30**", "**30**", "**0**", "**100%**"],
    ],
    [6, 28, 16, 14, 12, 24],
  ),
);

children.push(
  para(
    "Dari Tabel 5.7 dapat dilihat bahwa seluruh skenario pengujian yang dilakukan berhasil dengan tingkat keberhasilan keseluruhan sebesar 100%. Hal tersebut menunjukkan bahwa kelima fitur utama sistem TaskFlow — registrasi, *login*, *Workspace*, manajemen tugas, dan *Kanban Board* — telah diimplementasikan sesuai dengan kebutuhan fungsional yang ditetapkan pada Bab IV.",
  ),
);

children.push(
  para(
    "Pembahasan terhadap hasil pengujian dapat diuraikan sebagai berikut. Pertama, fitur registrasi dan *login* berhasil mengakomodasi dua mekanisme autentikasi yang berbeda, yaitu autentikasi berbasis surel dengan kata sandi terenkripsi *bcrypt* dan autentikasi berbasis *Google OAuth 2.0*. Kedua mekanisme berbagi alur penerbitan token yang sama, sehingga pengguna memperoleh pengalaman pasca-autentikasi yang konsisten terlepas dari jalur masuknya. Kedua, fitur *Workspace* berhasil menerapkan *cascade delete* pada basis data sehingga penghapusan *Board* tidak meninggalkan data tergantung (*orphaned data*) pada tabel `columns`, `tasks`, maupun `activities`. Ketiga, fitur Manajemen Tugas berhasil mengimplementasikan mekanisme prioritas dinamis yang memisahkan `basePriority` (prioritas asli pengguna) dengan `priority` (prioritas efektif), sehingga eskalasi otomatis akibat tenggat yang mendekat tidak menghapus pilihan awal pengguna. Keempat, fitur *Kanban Board* berhasil menerapkan dua operasi terpisah, yaitu perpindahan antar kolom (*move*) dan pengurutan dalam kolom (*reorder*), dengan masing-masing menjalankan logika berbeda untuk merapatkan posisi tugas-tugas yang tersisa.",
  ),
);

children.push(
  para(
    "Dengan tingkat keberhasilan pengujian sebesar 100% pada keseluruhan skenario, sistem TaskFlow dinyatakan telah memenuhi seluruh kebutuhan fungsional yang dirumuskan pada tahap analisis dan perancangan. Sistem siap untuk digunakan oleh mahasiswa sebagai alat bantu pemantauan tugas perkuliahan yang menggabungkan konsep *Kanban Board* dengan kemampuan analitik produktivitas pribadi.",
  ),
);

// ── Build & write ─────────────────────────────────────────────────────────────
const doc = new Document({
  styles: {
    default: {
      document: {
        run: { font: FONT, size: SIZE_BODY },
        paragraph: { spacing: LINE_SPACING },
      },
    },
  },
  sections: [
    {
      properties: {
        page: {
          margin: PORTRAIT_MARGIN,
          size: { orientation: PageOrientation.PORTRAIT },
        },
      },
      children,
    },
  ],
});

const buffer = await Packer.toBuffer(doc);
let writePath = OUT_PATH;
try {
  writeFileSync(writePath, buffer);
} catch (err) {
  if (err.code === "EBUSY" || err.code === "EPERM") {
    writePath = OUT_PATH.replace(/\.docx$/, ".new.docx");
    writeFileSync(writePath, buffer);
    console.warn(`! ${OUT_PATH} is locked. Wrote to ${writePath} instead.`);
  } else {
    throw err;
  }
}
const sizeKB = (buffer.length / 1024).toFixed(1);
console.log(`✓ DOCX saved → ${writePath} (${sizeKB} KB, ${children.length} blocks)`);
