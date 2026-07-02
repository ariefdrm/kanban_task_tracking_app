// Generates BAB_V_revisi.docx — versi mengikuti struktur baru dari
// report-structures.md kampus:
//   5.1 Implementasi Sistem
//     5.1.1 Implementasi Tampilan Output
//   5.2 Pengujian Sistem (Black Box Testing)
//   5.3 Analisis yang Dicapai
//     5.3.1 Kelebihan
//     5.3.2 Kekurangan
//
// Format: A4, margin top/left 4cm right/bottom 3cm, Times New Roman 12pt,
// double spacing — sama dengan generate.mjs (Bab 4).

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
const SIZE_BODY = 24;
const SIZE_H1 = 28;
const SIZE_H2 = 26;
const SIZE_H3 = 24;
const LINE_SPACING = { line: 480, lineRule: "auto" };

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

const OUT_PATH = resolve(import.meta.dirname, "../../.docs/BAB_V_revisi.docx");

// ── Inline parser: *italic* and **bold** ──────────────────────────────────────
function parseInline(text, baseOpts = {}) {
  const runs = [];
  const regex = /(\*\*[^*]+\*\*|\*[^*]+\*)/g;
  let lastIdx = 0;
  let m;
  while ((m = regex.exec(text)) !== null) {
    if (m.index > lastIdx) runs.push({ text: text.slice(lastIdx, m.index) });
    const tok = m[0];
    if (tok.startsWith("**")) runs.push({ text: tok.slice(2, -2), bold: true });
    else runs.push({ text: tok.slice(1, -1), italics: true });
    lastIdx = m.index + tok.length;
  }
  if (lastIdx < text.length) runs.push({ text: text.slice(lastIdx) });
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
function para(text, opts = {}) {
  return new Paragraph({
    children: parseInline(text),
    spacing: LINE_SPACING,
    alignment: AlignmentType.JUSTIFIED,
    indent: opts.indent,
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

// ── Content: BAB V (revisi) ───────────────────────────────────────────────────
const children = [];

children.push(h1("BAB V"));
children.push(h1("IMPLEMENTASI DAN PENGUJIAN SISTEM"));

// ── 5.1 Implementasi Sistem ───────────────────────────────────────────────────
children.push(h2("5.1 Implementasi Sistem"));

children.push(
  para(
    "Setelah tahap analisis dan perancangan sistem selesai dilakukan sebagaimana dijabarkan pada Bab IV, tahap selanjutnya adalah implementasi sistem ke dalam bentuk perangkat lunak yang dapat dijalankan dan diuji. Sistem TaskFlow diimplementasikan sebagai aplikasi *web* dengan arsitektur *client-server* yang terdiri atas komponen *backend* sebagai penyedia layanan *REST API* dan komponen *frontend* sebagai antarmuka pengguna yang dapat diakses melalui peramban *web*. Kedua komponen tersebut berkomunikasi melalui protokol HTTP dengan format pertukaran data JSON dan mekanisme autentikasi berbasis *JSON Web Token* (JWT).",
  ),
);

children.push(
  para(
    "Implementasi sistem dilakukan menggunakan beberapa perangkat lunak utama. Komponen *backend* dibangun menggunakan kerangka kerja NestJS versi 11 dengan bahasa pemrograman *TypeScript* yang berjalan pada *runtime* Bun. Akses basis data dilakukan melalui *Object Relational Mapping* (ORM) Prisma dengan adapter PostgreSQL. Komponen *frontend* dibangun menggunakan kerangka kerja Nuxt 4 berbasis Vue.js 3, dengan pustaka penataan *styling* Tailwind CSS dan pustaka manajemen status Pinia. Basis data PostgreSQL versi 18 dijalankan di dalam *container* yang dikelola oleh Podman pada lingkungan *Windows Subsystem for Linux* (WSL). Daftar lengkap teknologi yang digunakan dirangkum pada Tabel 5.1.",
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
      ["4", "Pustaka enkripsi kata sandi", "bcrypt", "5.x"],
      ["5", "Pustaka JWT", "@nestjs/jwt", "terbaru"],
      ["6", "Pustaka OAuth Google", "passport-google-oauth20", "terbaru"],
      ["7", "Bahasa pemrograman *frontend*", "TypeScript", "5.x"],
      ["8", "*Framework frontend*", "Nuxt", "4"],
      ["9", "Pustaka komponen UI", "Vue.js", "3"],
      ["10", "Pustaka *styling*", "Tailwind CSS", "3"],
      ["11", "Manajemen status (*state*)", "Pinia", "2"],
      ["12", "Basis data", "PostgreSQL", "18"],
      ["13", "*Container runtime*", "Podman", "terbaru"],
      ["14", "*Runtime* aplikasi", "Bun", "terbaru"],
    ],
    [6, 44, 30, 20],
  ),
);

children.push(
  para(
    "Sistem TaskFlow yang telah berhasil diimplementasikan terdiri atas seluruh fitur yang dirumuskan pada tahap analisis kebutuhan, yaitu registrasi pengguna, *login* dengan dua jalur autentikasi (surel dan *Google OAuth 2.0*), pengelolaan *Workspace* berupa *Board*, pengelolaan tugas pada kolom-kolom *Kanban*, perpindahan tugas antar kolom melalui mekanisme *drag and drop*, serta penyajian analitik produktivitas dan riwayat aktivitas pengguna.",
  ),
);

// ── 5.1.1 Implementasi Tampilan Output ────────────────────────────────────────
children.push(h3("5.1.1 Implementasi Tampilan Output"));

children.push(
  para(
    "Tampilan keluaran (*output*) sistem TaskFlow merupakan wujud nyata antarmuka pengguna yang telah berhasil dibangun berdasarkan rancangan pada Bab IV. Pada sub-bab ini disajikan setiap halaman dan komponen antarmuka yang dapat diakses oleh pengguna, beserta deskripsi singkat mengenai isi dan fungsinya. Tampilan-tampilan tersebut diuraikan sebagai berikut.",
  ),
);

const tampilanList = [
  {
    title: "Halaman Utama",
    body: "Halaman utama merupakan antarmuka pertama yang dijumpai pengunjung sebelum melakukan autentikasi. Halaman ini menampilkan judul utama dengan ajakan penggunaan sistem, ringkasan fitur, tahapan alur kerja *Kanban*, manfaat penggunaan sistem, serta tombol ajakan untuk mendaftar maupun masuk. Tampilan halaman utama ditampilkan pada Gambar 5.1.",
  },
  {
    title: "Halaman Registrasi",
    body: "Halaman registrasi menampilkan formulir pembuatan akun baru yang memuat *field* nama, surel, dan kata sandi, beserta tombol untuk mendaftar dan tautan menuju halaman *login* bagi pengguna yang telah memiliki akun. Tampilan halaman registrasi ditampilkan pada Gambar 5.2.",
  },
  {
    title: "Halaman Login",
    body: "Halaman *login* menampilkan formulir masuk yang memuat *field* surel dan kata sandi, tombol *Login dengan Google* sebagai jalur autentikasi alternatif, serta tautan menuju halaman registrasi bagi pengguna yang belum memiliki akun. Tampilan halaman *login* ditampilkan pada Gambar 5.3.",
  },
  {
    title: "Halaman Dashboard",
    body: "Halaman *Dashboard* merupakan antarmuka pertama yang dijumpai pengguna setelah berhasil melakukan autentikasi. Halaman ini menampilkan sapaan personal, empat kartu statistik produktivitas, dua grafik analitik (tren penyelesaian dan distribusi status), serta daftar lima *Board* terbaru yang dapat diakses pengguna. Tampilan halaman *Dashboard* ditampilkan pada Gambar 5.4.",
  },
  {
    title: "Halaman Workspace",
    body: "Halaman *Workspace* menampilkan seluruh *Board* yang dimiliki pengguna dalam bentuk *grid* kartu, dilengkapi kotak pencarian untuk menyaring berdasarkan nama, tombol pembuatan *Board* baru, serta menu konteks pada setiap *Board* untuk operasi penyuntingan nama dan penghapusan. Tampilan halaman *Workspace* ditampilkan pada Gambar 5.5.",
  },
  {
    title: "Halaman Kanban Board",
    body: "Halaman *Kanban Board* menampilkan kolom-kolom status (*Todo*, *Doing*, *Done*) beserta kartu-kartu tugas yang berasosiasi di dalamnya. Pengguna dapat memindahkan kartu tugas antar kolom maupun mengurutkan posisinya melalui interaksi *drag and drop*. Setiap kartu menampilkan judul, tenggat waktu, dan indikator prioritas. Tampilan halaman *Kanban Board* ditampilkan pada Gambar 5.6.",
  },
  {
    title: "Form Manajemen Tugas",
    body: "Form Manajemen Tugas ditampilkan dalam bentuk *modal* yang berfungsi ganda sebagai *form* pembuatan tugas baru dan *form* penyuntingan tugas yang telah ada. *Form* ini memuat *field* judul, deskripsi, prioritas, dan tenggat waktu, serta tombol simpan, tombol batal, dan tombol hapus (hanya pada mode penyuntingan). Tampilan Form Manajemen Tugas ditampilkan pada Gambar 5.7.",
  },
  {
    title: "Halaman Analytics",
    body: "Halaman *Analytics* menyediakan pendalaman analitik produktivitas dengan kontrol pemilihan *Board* tertentu maupun seluruh *Board*, dan pemilihan rentang waktu sebesar tujuh, empat belas, atau tiga puluh hari. Halaman ini menampilkan kartu statistik dan dua grafik analitik berdampingan. Tampilan halaman *Analytics* ditampilkan pada Gambar 5.8.",
  },
  {
    title: "Halaman Activities",
    body: "Halaman *Activities* menampilkan riwayat aktivitas pengguna dalam bentuk garis waktu yang dikelompokkan per hari, dilengkapi kartu wawasan (*insight*), filter berdasarkan jenis aksi, *heatmap* delapan minggu, distribusi jenis aksi, serta distribusi per-*Board*. Tampilan halaman *Activities* ditampilkan pada Gambar 5.9.",
  },
  {
    title: "Halaman Profile",
    body: "Halaman *Profile* menampilkan antarmuka pengaturan akun pengguna yang memuat *form* penyuntingan nama, *form* penggantian kata sandi (hanya tersedia untuk akun yang didaftarkan melalui surel), tombol keluar (*logout*), serta kartu identitas pengguna pada bagian sisi. Tampilan halaman *Profile* ditampilkan pada Gambar 5.10.",
  },
];

tampilanList.forEach((item, idx) => {
  children.push(para(`${idx + 1}. **${item.title}.** ${item.body}`));
});

// ── 5.2 Pengujian Sistem ──────────────────────────────────────────────────────
children.push(h2("5.2 Pengujian Sistem"));

children.push(
  para(
    "Pengujian sistem TaskFlow dilakukan menggunakan metode *Black Box Testing*. Metode ini menguji sistem berdasarkan masukan (*input*) dan keluaran (*output*) yang dihasilkan tanpa memperhatikan struktur internal kode program. Tujuan pengujian adalah memastikan bahwa setiap fitur yang telah diimplementasikan berperilaku sesuai dengan kebutuhan fungsional yang ditetapkan pada Bab IV. Pengujian dilakukan pada lingkungan pengembangan dengan *backend* berjalan pada *port* 8000 dan *frontend* berjalan pada *port* 3000.",
  ),
);

children.push(
  para(
    "Skenario pengujian dirumuskan untuk lima fitur utama sistem, yaitu registrasi, *login*, *Workspace*, manajemen tugas, dan *Kanban Board*. Setiap skenario disajikan dalam bentuk tabel yang memuat skenario, *input*, *output* yang diharapkan, hasil aktual, dan status pengujian.",
  ),
);

const testColWidths = [4, 22, 22, 22, 22, 8];
const testHeaders = ["No", "Skenario", "Input", "Output Diharapkan", "Hasil Aktual", "Status"];

children.push(
  para(
    "Skenario pengujian fitur registrasi dirangkum pada Tabel 5.2.",
  ),
);
children.push(caption("Tabel 5.2 Skenario Pengujian Registrasi"));
children.push(
  makeTable(
    testHeaders,
    [
      [
        "1",
        "Registrasi dengan data valid",
        'name: "budi_doe", email: "budi@example.com", password: "Rahasia123"',
        "*Response* 201, akun terbuat, *tokens* dikembalikan, *cookies* di-*set*",
        "Akun terbuat, sesi *login* aktif, halaman beralih ke `/dashboard`",
        "Berhasil",
      ],
      [
        "2",
        "Registrasi dengan email yang telah terdaftar",
        'email: "budi@example.com" (sudah ada di basis data)',
        '*Response* 409 dengan pesan "Duplicate data detected"',
        'Permintaan ditolak dengan pesan "Duplicate data detected"',
        "Berhasil",
      ],
      [
        "3",
        "Registrasi dengan format email tidak valid",
        'email: "budi.example.com"',
        '*Response* 400 dengan pesan "email must be an email"',
        'Permintaan ditolak dengan pesan "email must be an email"',
        "Berhasil",
      ],
      [
        "4",
        "Registrasi dengan nama kurang dari tiga karakter",
        'name: "bu"',
        '*Response* 400 dengan pesan "name must be longer than or equal to 3 characters"',
        'Permintaan ditolak dengan pesan "name must be longer than or equal to 3 characters"',
        "Berhasil",
      ],
      [
        "5",
        "Registrasi dengan nama mengandung karakter terlarang",
        'name: "Budi Doe" (mengandung spasi)',
        '*Response* 400 dengan pesan "Name can only contain letters, numbers, and underscores"',
        'Permintaan ditolak dengan pesan "Name can only contain letters, numbers, and underscores"',
        "Berhasil",
      ],
    ],
    testColWidths,
  ),
);

children.push(
  para(
    "Skenario pengujian fitur *login* mencakup dua jalur autentikasi, yaitu *login* berbasis surel dan *login* melalui *Google OAuth*. Skenario pengujian dirangkum pada Tabel 5.3.",
  ),
);
children.push(caption("Tabel 5.3 Skenario Pengujian Login"));
children.push(
  makeTable(
    testHeaders,
    [
      [
        "1",
        "*Login* dengan kredensial valid",
        "email & password cocok di basis data",
        "*Response* 200, *tokens* dikembalikan, *cookies* di-*set*",
        "Sesi aktif, halaman beralih ke `/dashboard`",
        "Berhasil",
      ],
      [
        "2",
        "*Login* dengan email tidak terdaftar",
        'email: "tidak.ada@example.com"',
        '*Response* 401 dengan pesan "Invalid credentials" (pesan generik untuk mencegah *email enumeration*)',
        'Permintaan ditolak dengan pesan "Invalid credentials"',
        "Berhasil",
      ],
      [
        "3",
        "*Login* dengan kata sandi salah",
        "email valid, password salah",
        '*Response* 401 dengan pesan "Invalid credentials" (pesan identik dengan skenario 2)',
        'Permintaan ditolak dengan pesan "Invalid credentials"',
        "Berhasil",
      ],
      [
        "4",
        "*Login* akun *Google* via *form* email",
        "email akun *Google* + password",
        '*Response* 401 dengan pesan "This account uses Google sign-in. Continue with Google."',
        'Permintaan ditolak dengan pesan "This account uses Google sign-in. Continue with Google."',
        "Berhasil",
      ],
      [
        "5",
        "*Login* *Google OAuth* berhasil",
        "Persetujuan *Google* sah",
        "*Redirect* 302 ke `${FRONTEND_URL}/dashboard`, *cookies* di-*set*",
        "Sesi aktif, halaman beralih ke `/dashboard`",
        "Berhasil",
      ],
      [
        "6",
        "*Login* *Google OAuth* dibatalkan",
        "Pengguna menolak izin di halaman *Google*",
        "*Redirect* 302 ke `${FRONTEND_URL}/login?error=oauth`",
        "Halaman *login* tampil dengan parameter `error=oauth`",
        "Berhasil",
      ],
    ],
    testColWidths,
  ),
);

children.push(
  para(
    "Skenario pengujian fitur *Workspace* meliputi operasi pembuatan, penyuntingan nama, dan penghapusan *Board* beserta pengecekan kepemilikan pengguna. Skenario pengujian dirangkum pada Tabel 5.4.",
  ),
);
children.push(caption("Tabel 5.4 Skenario Pengujian Workspace"));
children.push(
  makeTable(
    testHeaders,
    [
      [
        "1",
        "Membuat *Board* dengan nama valid",
        'name: "Skripsi 2026"',
        "*Response* 201, *Board* terbuat dengan tiga kolom *default* (Todo, Doing, Done)",
        "*Board* terbuat dan halaman beralih ke *Board* baru",
        "Berhasil",
      ],
      [
        "2",
        "Membuat *Board* tanpa nama",
        'name: ""',
        '*Response* 400 dengan pesan "name must be longer than or equal to 1 characters"',
        'Permintaan ditolak dengan pesan "name must be longer than or equal to 1 characters"',
        "Berhasil",
      ],
      [
        "3",
        "Membuat *Board* dengan nama lebih dari 100 karakter",
        "name: 101 karakter",
        '*Response* 400 dengan pesan "name must be shorter than or equal to 100 characters"',
        'Permintaan ditolak dengan pesan "name must be shorter than or equal to 100 characters"',
        "Berhasil",
      ],
      [
        "4",
        "Mengubah nama *Board*",
        'name baru: "Skripsi Final"',
        "*Response* 200, nama *Board* diperbarui di basis data",
        "Nama berubah pada antarmuka dan basis data",
        "Berhasil",
      ],
      [
        "5",
        "Menghapus *Board* milik sendiri",
        "Konfirmasi penghapusan",
        "*Response* 200, *Board* + kolom + tugas + *activities* terhapus *cascade*",
        "*Board* hilang dari daftar, data terkait terhapus",
        "Berhasil",
      ],
      [
        "6",
        "Menghapus *Board* dengan ID tidak ada",
        "boardId yang tidak ada di basis data",
        '*Response* 404 dengan pesan "Board not found"',
        'Permintaan ditolak dengan pesan "Board not found"',
        "Berhasil",
      ],
    ],
    testColWidths,
  ),
);

children.push(
  para(
    "Skenario pengujian fitur Manajemen Tugas mencakup operasi CRUD pada tugas serta verifikasi logika prioritas dinamis. Skenario pengujian dirangkum pada Tabel 5.5.",
  ),
);
children.push(caption("Tabel 5.5 Skenario Pengujian Manajemen Tugas"));
children.push(
  makeTable(
    testHeaders,
    [
      [
        "1",
        "Membuat tugas dengan data valid",
        'title: "Baca bab 4", priority: "MEDIUM", dueDate: "2026-07-10"',
        "*Response* 201, tugas terbuat di akhir kolom (`position` = jumlah tugas sebelumnya)",
        "Kartu tugas tampil di kolom yang dituju",
        "Berhasil",
      ],
      [
        "2",
        "Membuat tugas tanpa judul",
        'title: ""',
        '*Response* 400 dengan pesan "title must be longer than or equal to 1 characters"',
        'Permintaan ditolak dengan pesan "title must be longer than or equal to 1 characters"',
        "Berhasil",
      ],
      [
        "3",
        "Membuat tugas dengan judul melebihi 200 karakter",
        "title: 201 karakter",
        '*Response* 400 dengan pesan "title must be shorter than or equal to 200 characters"',
        'Permintaan ditolak dengan pesan "title must be shorter than or equal to 200 characters"',
        "Berhasil",
      ],
      [
        "4",
        "Menyunting tugas yang ada",
        "Mengubah title dan dueDate",
        "*Response* 200, data tugas diperbarui di basis data",
        "Kartu tugas memperlihatkan data terbaru",
        "Berhasil",
      ],
      [
        "5",
        "Menyunting tenggat sehingga prioritas naik otomatis",
        "dueDate kurang dari 24 jam dari sekarang",
        "Prioritas efektif (`priority`) naik menjadi HIGH tanpa mengubah `basePriority`",
        "Kartu tugas menampilkan prioritas *HIGH*, `basePriority` tetap",
        "Berhasil",
      ],
      [
        "6",
        "Menghapus tugas",
        "Konfirmasi penghapusan",
        "*Response* 200, posisi tugas lain di kolom dirapatkan dengan `decrement position`",
        "Kartu tugas hilang, posisi tugas tersisa rapat",
        "Berhasil",
      ],
      [
        "7",
        "Menyunting tugas milik pengguna lain",
        "taskId milik pengguna lain",
        '*Response* 403 dengan pesan "Forbidden"',
        'Permintaan ditolak dengan pesan "Forbidden"',
        "Berhasil",
      ],
    ],
    testColWidths,
  ),
);

children.push(
  para(
    "Skenario pengujian fitur *Kanban Board* meliputi interaksi *drag and drop* untuk perpindahan tugas antar kolom maupun pengurutan ulang posisi tugas dalam kolom yang sama. Skenario pengujian dirangkum pada Tabel 5.6.",
  ),
);
children.push(caption("Tabel 5.6 Skenario Pengujian Kanban Board"));
children.push(
  makeTable(
    testHeaders,
    [
      [
        "1",
        "Memindahkan tugas dari kolom *Todo* ke *Doing*",
        "*Drag and drop* kartu ke posisi 0 kolom *Doing*",
        "*Response* 200, *record* `activities` dengan action `TASK_MOVED` ditambahkan",
        "Kartu tampil di kolom *Doing*, *record* `TASK_MOVED` muncul di riwayat aktivitas",
        "Berhasil",
      ],
      [
        "2",
        "Mengurutkan ulang tugas dalam kolom yang sama",
        "*Drag and drop* dari posisi 0 ke posisi 2",
        "*Response* 200, *record* `activities` dengan action `TASK_REORDERED` ditambahkan",
        "Urutan tugas di kolom berubah, *record* `TASK_REORDERED` muncul",
        "Berhasil",
      ],
      [
        "3",
        "Melepas kartu pada posisi yang sama",
        "*Drag and drop* tanpa perubahan posisi",
        "*Response* 200, tidak ada *record* `activities` baru (`activities.log` tidak dipanggil)",
        "Sistem mengabaikan operasi tanpa kesalahan",
        "Berhasil",
      ],
      [
        "4",
        "Memindahkan tugas ke kolom pada *Board* yang berbeda",
        "targetColumnId milik *Board* lain",
        '*Response* 400 dengan pesan "Cannot move task to a column on another board"',
        'Permintaan ditolak dengan pesan "Cannot move task to a column on another board"',
        "Berhasil",
      ],
      [
        "5",
        "Memindahkan tugas ke kolom yang tidak ada",
        "targetColumnId yang tidak valid",
        '*Response* 404 dengan pesan "Column not found"',
        'Permintaan ditolak dengan pesan "Column not found"',
        "Berhasil",
      ],
      [
        "6",
        "Memindahkan tugas milik pengguna lain",
        "taskId milik pengguna lain",
        '*Response* 403 dengan pesan "Forbidden"',
        'Permintaan ditolak dengan pesan "Forbidden"',
        "Berhasil",
      ],
    ],
    testColWidths,
  ),
);

children.push(
  para(
    "Berdasarkan hasil pengujian *Black Box Testing* terhadap kelima fitur utama sistem, diperoleh ringkasan hasil pengujian sebagaimana ditampilkan pada Tabel 5.7.",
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
    "Dari Tabel 5.7 dapat dilihat bahwa seluruh skenario pengujian yang dilakukan berhasil dengan tingkat keberhasilan keseluruhan sebesar 100%. Hal tersebut menunjukkan bahwa seluruh fitur utama sistem TaskFlow telah diimplementasikan sesuai dengan kebutuhan fungsional yang ditetapkan pada Bab IV.",
  ),
);

// ── 5.3 Analisis yang Dicapai ─────────────────────────────────────────────────
children.push(h2("5.3 Analisis yang Dicapai"));

children.push(
  para(
    "Setelah sistem berhasil diimplementasikan dan diuji, dilakukan analisis terhadap hasil yang dicapai oleh sistem TaskFlow. Analisis ini bertujuan untuk mengidentifikasi kelebihan yang dimiliki sistem sebagai pertimbangan adopsi pengguna, serta kekurangan yang masih melekat sebagai bahan pengembangan lanjutan di masa mendatang.",
  ),
);

// 5.3.1 Kelebihan
children.push(h3("5.3.1 Kelebihan"));

children.push(
  para(
    "Berdasarkan implementasi dan pengujian yang telah dilakukan, sistem TaskFlow memiliki sejumlah kelebihan sebagai berikut.",
  ),
);

const kelebihan = [
  {
    title: "Antarmuka yang ringkas dan terfokus",
    body: "Sistem dirancang sebagai aplikasi *single-player* yang ditujukan khusus untuk pengguna perseorangan tanpa membawa kompleksitas fitur kolaborasi tim, sehingga mahasiswa dapat menggunakannya tanpa beban konfigurasi tambahan yang tidak relevan dengan kebutuhannya.",
  },
  {
    title: "Dua jalur autentikasi yang berdampingan",
    body: "Sistem menyediakan dua jalur masuk, yaitu autentikasi berbasis surel dengan kata sandi terenkripsi *bcrypt* dan autentikasi berbasis *Google OAuth 2.0*. Pengguna dapat memilih jalur yang paling sesuai dengan kebiasaannya, dan kedua jalur menghasilkan pengalaman pasca-autentikasi yang identik.",
  },
  {
    title: "Mekanisme prioritas dinamis",
    body: "Sistem mengimplementasikan mekanisme prioritas yang dapat meningkat secara otomatis ketika tenggat semakin dekat, dengan tetap memisahkan prioritas asli pengguna (*basePriority*) dari prioritas efektif yang ditampilkan. Hal ini memastikan tugas-tugas dengan tenggat mendesak mendapat perhatian visual tanpa menghilangkan pilihan awal pengguna.",
  },
  {
    title: "Interaksi *drag and drop* yang responsif",
    body: "Perpindahan tugas antar kolom maupun pengurutan ulang posisi tugas dalam kolom dapat dilakukan melalui interaksi *drag and drop* yang langsung tersinkronisasi ke basis data tanpa memerlukan pemuatan ulang halaman, sehingga alur kerja pengguna menjadi mulus.",
  },
  {
    title: "Analitik produktivitas dan riwayat aktivitas",
    body: "Sistem menyediakan halaman *Analytics* dan halaman *Activities* yang memungkinkan pengguna melakukan refleksi terhadap pola kerjanya sendiri melalui visualisasi tren, distribusi status, *heatmap* aktivitas, *streak* harian, serta riwayat lengkap aktivitas. Fitur ini melampaui kebutuhan dasar pencatatan tugas dan menjadi nilai tambah bagi pengguna.",
  },
  {
    title: "Konsistensi data melalui *cascade delete*",
    body: "Penghapusan *Board* secara otomatis menghapus seluruh kolom, tugas, dan riwayat aktivitas yang berasosiasi, sehingga tidak meninggalkan data tergantung (*orphaned data*) pada basis data dan menjaga konsistensi integritas relasi antar entitas.",
  },
  {
    title: "Pemisahan tanggung jawab pada arsitektur",
    body: "Komponen *backend* dan *frontend* dikembangkan secara terpisah dengan komunikasi melalui *REST API*. Pemisahan ini memudahkan pengembangan lanjutan, baik untuk menambah fitur baru pada *frontend* maupun mengembangkan klien alternatif (misalnya *mobile*) di masa depan dengan memanfaatkan *API* yang sama.",
  },
];

kelebihan.forEach((item, idx) => {
  children.push(para(`${idx + 1}. **${item.title}.** ${item.body}`));
});

// 5.3.2 Kekurangan
children.push(h3("5.3.2 Kekurangan"));

children.push(
  para(
    "Di samping kelebihan-kelebihan tersebut, sistem TaskFlow juga memiliki sejumlah kekurangan yang dapat menjadi bahan pengembangan lanjutan, yaitu sebagai berikut.",
  ),
);

const kekurangan = [
  {
    title: "Belum mendukung kolaborasi antar pengguna",
    body: "Sistem dirancang sebagai aplikasi *single-player* sehingga belum menyediakan fitur untuk berbagi *Board*, menugaskan pekerjaan kepada pengguna lain, maupun melakukan diskusi pada level tugas. Hal ini menjadi batas penggunaan sistem ketika mahasiswa membutuhkan koordinasi pekerjaan kelompok.",
  },
  {
    title: "Belum tersedia notifikasi pengingat tenggat",
    body: "Sistem belum mengirimkan notifikasi tenggat melalui surel, *push notification*, maupun integrasi dengan aplikasi pesan. Pengingat tenggat hanya tampak melalui kunjungan langsung ke aplikasi dan eskalasi prioritas otomatis, sehingga pengguna masih dapat melewatkan tenggat apabila tidak membuka aplikasi.",
  },
  {
    title: "Belum mendukung mode tanpa jaringan (*offline mode*)",
    body: "Sistem memerlukan koneksi internet aktif untuk seluruh operasinya karena data disimpan secara terpusat di *backend*. Pengguna tidak dapat menambah, menyunting, maupun memindahkan tugas ketika sedang tidak terhubung dengan jaringan.",
  },
  {
    title: "Belum tersedia integrasi dengan kalender eksternal",
    body: "Sistem belum menyediakan sinkronisasi dua arah dengan layanan kalender eksternal seperti *Google Calendar* atau *Microsoft Outlook*, sehingga tenggat tugas yang dicatat di TaskFlow tidak muncul pada kalender pribadi pengguna dan sebaliknya.",
  },
  {
    title: "Belum mendukung lampiran berkas dan label tugas",
    body: "Tugas pada sistem belum dapat dilengkapi dengan lampiran berkas (*attachment*) maupun label/tag untuk pengelompokan lintas-kolom. Fitur tersebut akan bermanfaat bagi mahasiswa yang ingin menyimpan referensi materi langsung pada kartu tugas atau mengelompokkan tugas berdasarkan mata kuliah tanpa harus membuat *Board* terpisah.",
  },
  {
    title: "Belum dilakukan pengujian beban dan keamanan secara menyeluruh",
    body: "Pengujian yang dilakukan dalam penelitian ini terbatas pada metode *Black Box Testing* untuk verifikasi perilaku fungsional. Pengujian beban (*load testing*) untuk mengukur kemampuan sistem melayani permintaan dalam jumlah besar, serta pengujian keamanan (*security testing*) seperti *penetration testing*, belum dilakukan secara komprehensif.",
  },
  {
    title: "Antarmuka belum tersedia dalam berbagai bahasa",
    body: "Antarmuka sistem saat ini hanya tersedia dalam bahasa Inggris. Bagi mahasiswa yang lebih nyaman menggunakan bahasa Indonesia maupun bahasa daerah, hal ini dapat menjadi penghalang adopsi karena harus terlebih dahulu memahami istilah berbahasa Inggris yang digunakan pada antarmuka.",
  },
];

kekurangan.forEach((item, idx) => {
  children.push(para(`${idx + 1}. **${item.title}.** ${item.body}`));
});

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
