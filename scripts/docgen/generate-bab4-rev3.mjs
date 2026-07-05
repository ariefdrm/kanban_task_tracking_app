// Generates BAB_IV_revisi_v3.docx — versi setelah bimbingan dosen.
// Perubahan format:
//   - 4.2.1 & 4.2.2 sekarang numbered list (bukan tabel)
//   - 4.3.2 memuat 26 tabel deskripsi Use Case dengan format Aktor|Sistem
//     mengikuti template dosen (Nama, Aktor, Deskripsi, Exception,
//     Pre condition, skenario normal + alternatif, Post condition).

import { readFileSync, writeFileSync } from "fs";
import { resolve } from "path";
import imageSize from "image-size";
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
  ImageRun,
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
const LANDSCAPE_MARGIN = PORTRAIT_MARGIN;

const BORDER = {
  top: { style: BorderStyle.SINGLE, size: 4, color: "000000" },
  bottom: { style: BorderStyle.SINGLE, size: 4, color: "000000" },
  left: { style: BorderStyle.SINGLE, size: 4, color: "000000" },
  right: { style: BorderStyle.SINGLE, size: 4, color: "000000" },
};

const DIAGRAMS_OLD = resolve(import.meta.dirname, "../../.docs/diagrams");
const DIAGRAMS_NEW = resolve(import.meta.dirname, "../../.docs/diagrams-v2");
const OUT_PATH = resolve(import.meta.dirname, "../../.docs/BAB_IV_revisi_v3.docx");

const PORTRAIT_CONTENT_INCHES = 5.51;
const LANDSCAPE_CONTENT_INCHES = 8.94;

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

function figCaption(text) {
  return new Paragraph({
    children: [new TextRun({ text, font: FONT, size: SIZE_BODY, italics: true })],
    alignment: AlignmentType.CENTER,
    spacing: { before: 80, after: 240 },
  });
}

function makeCell(text, opts = {}) {
  const {
    bold = false,
    shading = null,
    width = null,
    align = AlignmentType.LEFT,
    columnSpan = 1,
  } = opts;
  return new TableCell({
    width: width ? { size: width, type: WidthType.PERCENTAGE } : undefined,
    shading: shading ? { fill: shading, type: "clear" } : undefined,
    borders: BORDER,
    columnSpan,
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

// Renders a Use Case description table in the format mandated by the advisor:
// Aktor|Sistem two-column scenario table with merged header rows.
function makeUseCaseDetailTable(uc) {
  const rows = [];
  const LABEL_W = 35;
  const VALUE_W = 65;
  const LABEL_SHADE = "F5F5F5";
  const HEADER_SHADE = "E0E0E0";

  function labelValueRow(label, value) {
    return new TableRow({
      children: [
        makeCell(label, { bold: true, shading: LABEL_SHADE, width: LABEL_W }),
        makeCell(value, { width: VALUE_W }),
      ],
    });
  }

  function mergedHeaderRow(text) {
    return new TableRow({
      children: [makeCell(text, { bold: true, shading: LABEL_SHADE, columnSpan: 2 })],
    });
  }

  function actorRow(text) {
    return new TableRow({
      children: [
        makeCell(text, { width: LABEL_W }),
        makeCell("", { width: VALUE_W }),
      ],
    });
  }

  function systemRow(text) {
    return new TableRow({
      children: [
        makeCell("", { width: LABEL_W }),
        makeCell(text, { width: VALUE_W }),
      ],
    });
  }

  rows.push(labelValueRow("Nama use case", uc.nama));
  rows.push(labelValueRow("Aktor", uc.aktor));
  rows.push(labelValueRow("Deskripsi", uc.deskripsi));
  rows.push(labelValueRow("Exception", uc.exception || "-"));
  rows.push(labelValueRow("Pre condition", uc.preCondition));

  rows.push(
    new TableRow({
      children: [
        makeCell("Aktor", {
          bold: true,
          shading: HEADER_SHADE,
          align: AlignmentType.CENTER,
          width: LABEL_W,
        }),
        makeCell("Sistem", {
          bold: true,
          shading: HEADER_SHADE,
          align: AlignmentType.CENTER,
          width: VALUE_W,
        }),
      ],
    }),
  );

  rows.push(mergedHeaderRow("Skenario normal"));
  uc.normal.forEach((step, i) => {
    const num = i + 1;
    const line = `${num}. ${step.text}`;
    rows.push(step.side === "sistem" ? systemRow(line) : actorRow(line));
  });

  rows.push(mergedHeaderRow("Skenario alternatif"));
  if (!uc.alt || uc.alt.length === 0) {
    rows.push(
      new TableRow({
        children: [
          makeCell("-", { columnSpan: 2, align: AlignmentType.CENTER }),
        ],
      }),
    );
  } else {
    uc.alt.forEach((step) => {
      const line = `${step.code} ${step.text}`;
      rows.push(step.side === "sistem" ? systemRow(line) : actorRow(line));
    });
  }

  rows.push(labelValueRow("Post condition", uc.postCondition));

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows,
  });
}

function imageEmbed(filenamePng, containerWidthInches, folder = "old", pageBreak = true) {
  const dir = folder === "new" ? DIAGRAMS_NEW : DIAGRAMS_OLD;
  const pngPath = resolve(dir, filenamePng);
  const svgPath = pngPath.replace(/\.png$/i, ".svg");
  const pngData = readFileSync(pngPath);
  const svgData = readFileSync(svgPath);

  const { width: srcW, height: srcH } = imageSize(pngData);
  const maxWidthPx = containerWidthInches * 96;
  const scale = Math.min(1, maxWidthPx / srcW);
  const w = Math.round(srcW * scale);
  const h = Math.round(srcH * scale);

  return new Paragraph({
    children: [
      new ImageRun({
        data: svgData,
        type: "svg",
        transformation: { width: w, height: h },
        fallback: { data: pngData, type: "png" },
      }),
    ],
    alignment: AlignmentType.CENTER,
    spacing: { before: 120, after: 80 },
    pageBreakBefore: pageBreak,
  });
}

// ── Sections management ──────────────────────────────────────────────────────
const sections = [];
let current = { orientation: "portrait", children: [] };

function flushSection() {
  if (current.children.length === 0) return;
  sections.push(current);
  current = { orientation: "portrait", children: [] };
}

function switchOrientation(orientation) {
  if (current.orientation === orientation) return;
  flushSection();
  current = { orientation, children: [] };
}

function push(...items) {
  current.children.push(...items);
}

// ── Kebutuhan Fungsional & Non-Fungsional data ───────────────────────────────
const kebutuhanFungsional = [
  {
    kode: "F-01",
    nama: "Registrasi Akun",
    deskripsi:
      "Sistem menyediakan mekanisme pembuatan akun baru menggunakan nama, email, dan kata sandi.",
  },
  {
    kode: "F-02",
    nama: "*Login*",
    deskripsi:
      "Sistem menyediakan mekanisme masuk (autentikasi) menggunakan email dan kata sandi, serta jalur autentikasi alternatif melalui *Google OAuth 2.0*.",
  },
  {
    kode: "F-03",
    nama: "Manajemen *Workspace*",
    deskripsi:
      "Sistem memungkinkan pengguna membuat, mengubah nama, dan menghapus *Board* (*Workspace*) untuk mengelompokkan tugas berdasarkan mata kuliah atau kebutuhan tertentu.",
  },
  {
    kode: "F-04",
    nama: "Manajemen Tugas",
    deskripsi:
      "Sistem menyediakan operasi *Create*, *Read*, *Update*, dan *Delete* (CRUD) terhadap tugas pada *Board* yang dimiliki pengguna.",
  },
  {
    kode: "F-05",
    nama: "*Kanban Board*",
    deskripsi:
      "Sistem menampilkan tugas dalam representasi visual *Kanban Board* yang terdiri atas kolom-kolom status: *To Do*, *Doing*, dan *Done*.",
  },
  {
    kode: "F-06",
    nama: "Perpindahan Status Tugas",
    deskripsi:
      "Sistem memungkinkan pengguna memindahkan tugas dari satu kolom status ke kolom status lainnya melalui mekanisme *drag and drop*, serta mengurutkan ulang posisi tugas dalam kolom yang sama.",
  },
  {
    kode: "F-07",
    nama: "Monitoring Status Tugas",
    deskripsi:
      "Sistem memungkinkan pengguna melihat status setiap tugas berdasarkan posisi tugas pada *Kanban Board*, dilengkapi ringkasan analitik produktivitas dan riwayat aktivitas.",
  },
];

const kebutuhanNonFungsional = [
  {
    kode: "NF-01",
    nama: "*Usability*",
    deskripsi:
      "Antarmuka sistem dirancang agar mudah digunakan oleh mahasiswa tanpa latar belakang teknis, dengan interaksi utama berupa *drag and drop* dan formulir sederhana.",
  },
  {
    kode: "NF-02",
    nama: "*Performance*",
    deskripsi:
      "Waktu respons untuk operasi baca dan tulis pada satu tugas maksimal 500 milidetik pada koneksi normal.",
  },
  {
    kode: "NF-03",
    nama: "*Security*",
    deskripsi:
      "Kata sandi pengguna disimpan dalam bentuk *hash* menggunakan algoritma *bcrypt*. Akses ke *endpoint* terautentikasi diamankan menggunakan *JSON Web Token* (JWT) dengan mekanisme rotasi *refresh token*.",
  },
  {
    kode: "NF-04",
    nama: "*Availability*",
    deskripsi:
      "Sistem dapat diakses selama layanan *backend* dan basis data berjalan. Kegagalan pada koneksi *Google OAuth* tidak menghentikan jalur autentikasi berbasis email dan kata sandi.",
  },
  {
    kode: "NF-05",
    nama: "*Compatibility*",
    deskripsi:
      "Antarmuka *frontend* dapat diakses melalui peramban modern (*Google Chrome*, *Mozilla Firefox*, *Microsoft Edge*) pada perangkat *desktop* dan *mobile*.",
  },
  {
    kode: "NF-06",
    nama: "*Maintainability*",
    deskripsi:
      "Kode sumber dikembangkan dengan pola berlapis pada *backend* (*NestJS*) dan struktur direktori berbasis konvensi pada *frontend* (*Nuxt 4*), sehingga memudahkan pengembangan dan penambahan fitur di masa mendatang.",
  },
];

// ── 26 Use Case data ─────────────────────────────────────────────────────────
const useCases = [
  {
    kode: "UC-01",
    nama: "Registrasi",
    aktor: "Pengguna",
    deskripsi: "Pengguna membuat akun baru pada sistem menggunakan nama, email, dan kata sandi.",
    preCondition: "Pengguna belum memiliki akun dan sedang berada pada halaman registrasi.",
    normal: [
      { side: "aktor", text: "Membuka halaman registrasi." },
      { side: "sistem", text: "Menampilkan formulir registrasi." },
      { side: "aktor", text: "Mengisi nama, email, dan kata sandi." },
      { side: "aktor", text: "Menekan tombol Daftar." },
      { side: "sistem", text: "Memvalidasi kelengkapan dan format data." },
      { side: "sistem", text: "Mengamankan kata sandi (bcrypt) dan menyimpan akun baru." },
      { side: "sistem", text: "Menerbitkan sesi login dan mengarahkan ke halaman utama." },
    ],
    alt: [
      { code: "5.a", text: "Data tidak valid — sistem menampilkan pesan kesalahan." },
      { code: "5.b", text: "Email sudah terdaftar — sistem menampilkan pesan Duplicate data detected." },
    ],
    postCondition: "Akun baru tersimpan di basis data dan pengguna berhasil masuk ke Dashboard.",
  },
  {
    kode: "UC-02",
    nama: "Login Email",
    aktor: "Pengguna",
    deskripsi:
      "Pengguna masuk ke sistem menggunakan email dan kata sandi yang telah terdaftar.",
    preCondition: "Pengguna telah memiliki akun terdaftar melalui jalur email.",
    normal: [
      { side: "aktor", text: "Membuka halaman login." },
      { side: "sistem", text: "Menampilkan formulir login." },
      { side: "aktor", text: "Mengisi email dan kata sandi." },
      { side: "aktor", text: "Menekan tombol Masuk." },
      { side: "sistem", text: "Memvalidasi kredensial pada basis data." },
      { side: "sistem", text: "Menerbitkan sesi login dan mengarahkan ke Dashboard." },
    ],
    alt: [
      { code: "5.a", text: "Email tidak terdaftar atau kata sandi salah — sistem menampilkan pesan Invalid credentials." },
      { code: "5.b", text: "Akun terdaftar melalui Google — sistem menampilkan pesan pengarahan untuk memakai Login dengan Google." },
    ],
    postCondition: "Pengguna memiliki sesi login aktif dan dapat mengakses fitur inti.",
  },
  {
    kode: "UC-03",
    nama: "Login Google",
    aktor: "Pengguna, Google OAuth 2.0",
    deskripsi:
      "Pengguna masuk ke sistem menggunakan akun Google melalui protokol OAuth 2.0.",
    preCondition: "Pengguna memiliki akun Google yang aktif.",
    normal: [
      { side: "aktor", text: "Membuka halaman login." },
      { side: "aktor", text: "Menekan tombol Login dengan Google." },
      { side: "sistem", text: "Mengarahkan pengguna ke halaman izin Google." },
      { side: "aktor", text: "Memilih akun Google dan memberi izin." },
      { side: "sistem", text: "Menerima persetujuan Google dan mengambil profil pengguna." },
      { side: "sistem", text: "Mencari atau membuat akun berdasarkan email Google." },
      { side: "sistem", text: "Menerbitkan sesi login dan mengarahkan ke Dashboard." },
    ],
    alt: [
      { code: "4.a", text: "Pengguna menolak izin — sistem mengarahkan kembali ke /login?error=oauth." },
    ],
    postCondition: "Pengguna memiliki sesi login aktif melalui akun Google.",
  },
  {
    kode: "UC-04",
    nama: "Refresh Token",
    aktor: "Pengguna",
    deskripsi:
      "Sistem memperbarui pasangan access token dan refresh token untuk memperpanjang sesi pengguna tanpa harus login ulang.",
    preCondition: "Pengguna memiliki refresh token valid yang belum kadaluarsa.",
    normal: [
      { side: "aktor", text: "Mengirim permintaan refresh dengan refresh_token cookie." },
      { side: "sistem", text: "Memvalidasi refresh_token pada tabel refresh_tokens." },
      { side: "sistem", text: "Menghapus refresh_token lama dari basis data (rotasi)." },
      { side: "sistem", text: "Menerbitkan pasangan token baru dan menyimpannya di basis data." },
      { side: "sistem", text: "Mengirimkan token baru pada body response dan cookies." },
    ],
    alt: [
      { code: "2.a", text: "Refresh token tidak valid atau telah kadaluarsa — sistem menolak dengan 401 Invalid or expired refresh token." },
    ],
    postCondition: "Sesi login pengguna diperpanjang dengan pasangan token baru.",
  },
  {
    kode: "UC-05",
    nama: "Logout",
    aktor: "Pengguna",
    deskripsi: "Pengguna keluar dari sesi login yang sedang aktif.",
    preCondition: "Pengguna memiliki sesi login aktif.",
    normal: [
      { side: "aktor", text: "Menekan tombol Sign out pada halaman Profile." },
      { side: "sistem", text: "Menghapus refresh_token dari basis data." },
      { side: "sistem", text: "Mengosongkan cookies access_token dan refresh_token." },
      { side: "sistem", text: "Mengarahkan pengguna ke halaman login." },
    ],
    alt: [],
    postCondition: "Sesi login pengguna berakhir dan cookies terhapus.",
  },
  {
    kode: "UC-06",
    nama: "Membuat Board",
    aktor: "Pengguna",
    deskripsi:
      "Pengguna membuat Board baru untuk mengelompokkan tugas berdasarkan mata kuliah atau kebutuhan tertentu.",
    preCondition: "Pengguna telah login dan berada pada halaman Workspace atau Dashboard.",
    normal: [
      { side: "aktor", text: "Menekan tombol New board." },
      { side: "sistem", text: "Menampilkan modal pembuatan Board." },
      { side: "aktor", text: "Mengisi nama Board dan menekan Simpan." },
      { side: "sistem", text: "Memvalidasi nama Board (1–100 karakter)." },
      { side: "sistem", text: "Membuat Board baru beserta 3 kolom default (Todo, Doing, Done)." },
      { side: "sistem", text: "Mengarahkan pengguna ke halaman Board yang baru dibuat." },
    ],
    alt: [
      { code: "4.a", text: "Nama Board kosong atau melebihi 100 karakter — sistem menampilkan pesan kesalahan validasi." },
    ],
    postCondition: "Board baru tersimpan di basis data beserta 3 kolom default.",
  },
  {
    kode: "UC-07",
    nama: "Melihat Daftar Board",
    aktor: "Pengguna",
    deskripsi: "Pengguna melihat daftar seluruh Board yang dimilikinya.",
    preCondition: "Pengguna telah login.",
    normal: [
      { side: "aktor", text: "Membuka halaman Workspace." },
      { side: "sistem", text: "Mengambil daftar Board milik pengguna dari basis data." },
      { side: "sistem", text: "Menampilkan grid kartu Board terurut berdasarkan waktu pembaruan." },
    ],
    alt: [
      { code: "3.a", text: "Pengguna belum memiliki Board — sistem menampilkan empty state dengan ajakan membuat Board baru." },
    ],
    postCondition: "Daftar Board pengguna tampil pada halaman Workspace.",
  },
  {
    kode: "UC-08",
    nama: "Membuka Board",
    aktor: "Pengguna",
    deskripsi:
      "Pengguna membuka Board tertentu untuk melihat detail dan tugas-tugas di dalamnya.",
    preCondition: "Pengguna telah login dan Board yang dituju milik pengguna.",
    normal: [
      { side: "aktor", text: "Menekan kartu Board di halaman Workspace." },
      { side: "sistem", text: "Mengambil detail Board beserta seluruh kolom dan tugas." },
      { side: "sistem", text: "Menampilkan halaman Kanban Board." },
    ],
    alt: [
      { code: "2.a", text: "Board tidak ditemukan — sistem menampilkan pesan Board not found." },
      { code: "2.b", text: "Board bukan milik pengguna — sistem menampilkan pesan Forbidden." },
    ],
    postCondition: "Halaman Kanban Board terbuka dengan tampilan kolom dan tugas.",
  },
  {
    kode: "UC-09",
    nama: "Mengubah Nama Board",
    aktor: "Pengguna",
    deskripsi: "Pengguna mengubah nama Board yang dimilikinya.",
    preCondition: "Pengguna telah login dan Board milik pengguna.",
    normal: [
      { side: "aktor", text: "Memilih menu Rename board." },
      { side: "sistem", text: "Menampilkan modal pergantian nama dengan nama saat ini." },
      { side: "aktor", text: "Mengisi nama baru dan menekan Save changes." },
      { side: "sistem", text: "Memvalidasi nama dan kepemilikan Board." },
      { side: "sistem", text: "Memperbarui nama Board di basis data." },
      { side: "sistem", text: "Memperbarui header Board dan daftar Workspace." },
    ],
    alt: [
      { code: "4.a", text: "Nama tidak valid — sistem menampilkan pesan kesalahan validasi." },
      { code: "4.b", text: "Board bukan milik pengguna — sistem menolak dengan pesan Forbidden." },
    ],
    postCondition: "Nama Board diperbarui pada basis data dan tampilan.",
  },
  {
    kode: "UC-10",
    nama: "Menghapus Board",
    aktor: "Pengguna",
    deskripsi: "Pengguna menghapus Board beserta seluruh isinya.",
    preCondition: "Pengguna telah login dan Board milik pengguna.",
    normal: [
      { side: "aktor", text: "Memilih menu Delete board." },
      { side: "sistem", text: "Menampilkan dialog konfirmasi penghapusan." },
      { side: "aktor", text: "Mengonfirmasi penghapusan." },
      { side: "sistem", text: "Memvalidasi kepemilikan Board." },
      { side: "sistem", text: "Menghapus Board beserta kolom, tugas, dan riwayat aktivitas secara cascade." },
      { side: "sistem", text: "Mengarahkan pengguna kembali ke halaman Workspace." },
    ],
    alt: [
      { code: "4.a", text: "Board bukan milik pengguna — sistem menolak dengan pesan Forbidden." },
    ],
    postCondition: "Board terhapus permanen beserta seluruh data terkait.",
  },
  {
    kode: "UC-11",
    nama: "Menambah Kolom",
    aktor: "Pengguna",
    deskripsi: "Pengguna menambah kolom baru pada Board.",
    preCondition: "Pengguna telah login dan berada pada halaman Kanban Board miliknya.",
    normal: [
      { side: "aktor", text: "Menekan tombol tambah kolom pada Kanban Board." },
      { side: "sistem", text: "Menampilkan formulir kolom baru." },
      { side: "aktor", text: "Mengisi nama kolom dan memilih tipe kolom." },
      { side: "sistem", text: "Memvalidasi data dan menyimpan kolom baru di akhir daftar." },
      { side: "sistem", text: "Menampilkan kolom baru pada Kanban Board." },
    ],
    alt: [
      { code: "4.a", text: "Data tidak valid — sistem menampilkan pesan kesalahan validasi." },
    ],
    postCondition: "Kolom baru tersimpan dan tampil pada Kanban Board.",
  },
  {
    kode: "UC-12",
    nama: "Mengubah Kolom",
    aktor: "Pengguna",
    deskripsi: "Pengguna mengubah nama atau tipe kolom pada Board.",
    preCondition: "Pengguna telah login dan kolom milik pengguna.",
    normal: [
      { side: "aktor", text: "Memilih menu Edit column." },
      { side: "sistem", text: "Menampilkan formulir dengan data kolom saat ini." },
      { side: "aktor", text: "Mengubah nama atau tipe kolom dan menekan Simpan." },
      { side: "sistem", text: "Memvalidasi data dan memperbarui kolom di basis data." },
      { side: "sistem", text: "Memperbarui tampilan kolom pada Kanban Board." },
    ],
    alt: [
      { code: "4.a", text: "Data tidak valid — sistem menampilkan pesan kesalahan." },
    ],
    postCondition: "Data kolom diperbarui pada basis data dan tampilan.",
  },
  {
    kode: "UC-13",
    nama: "Menghapus Kolom",
    aktor: "Pengguna",
    deskripsi: "Pengguna menghapus kolom dari Board beserta tugas di dalamnya.",
    preCondition: "Pengguna telah login dan kolom milik pengguna.",
    normal: [
      { side: "aktor", text: "Memilih menu Delete column." },
      { side: "sistem", text: "Menampilkan dialog konfirmasi." },
      { side: "aktor", text: "Mengonfirmasi penghapusan." },
      { side: "sistem", text: "Memvalidasi kepemilikan kolom." },
      { side: "sistem", text: "Menghapus kolom beserta seluruh tugas di dalamnya secara cascade." },
      { side: "sistem", text: "Memperbarui tampilan Board." },
    ],
    alt: [
      { code: "4.a", text: "Kolom bukan milik pengguna — sistem menolak dengan pesan Forbidden." },
    ],
    postCondition: "Kolom dan seluruh tugas di dalamnya terhapus permanen.",
  },
  {
    kode: "UC-14",
    nama: "Mengurutkan Ulang Kolom",
    aktor: "Pengguna",
    deskripsi:
      "Pengguna mengubah urutan kolom pada Board melalui interaksi drag and drop.",
    preCondition: "Pengguna telah login dan berada pada halaman Kanban Board miliknya.",
    normal: [
      { side: "aktor", text: "Menarik header kolom yang ingin dipindahkan." },
      { side: "aktor", text: "Melepas kolom pada posisi baru." },
      { side: "sistem", text: "Memperbarui posisi kolom pada basis data." },
      { side: "sistem", text: "Memperbarui tampilan urutan kolom pada Board." },
    ],
    alt: [],
    postCondition: "Urutan kolom pada Board diperbarui.",
  },
  {
    kode: "UC-15",
    nama: "Membuat Tugas",
    aktor: "Pengguna",
    deskripsi: "Pengguna menambah tugas baru pada kolom Kanban Board.",
    preCondition: "Pengguna telah login dan berada pada halaman Kanban Board miliknya.",
    normal: [
      { side: "aktor", text: "Menekan tombol + Add task pada kolom yang dituju." },
      { side: "sistem", text: "Menampilkan modal Form Manajemen Tugas." },
      { side: "aktor", text: "Mengisi judul, deskripsi, prioritas, tenggat, dan menekan Simpan." },
      { side: "sistem", text: "Memvalidasi data dan kepemilikan kolom." },
      { side: "sistem", text: "Menghitung prioritas efektif berdasarkan tenggat." },
      { side: "sistem", text: "Menyimpan tugas baru di akhir kolom." },
      { side: "sistem", text: "Mencatat aktivitas TASK_CREATED pada tabel activities." },
      { side: "sistem", text: "Menambah kartu tugas pada tampilan Kanban Board." },
    ],
    alt: [
      { code: "4.a", text: "Judul kosong atau data tidak valid — sistem menampilkan pesan kesalahan validasi." },
      { code: "4.b", text: "Kolom tidak ditemukan atau bukan milik pengguna — sistem menolak dengan pesan yang sesuai." },
    ],
    postCondition: "Tugas baru tersimpan pada basis data dan tampil pada Kanban Board.",
  },
  {
    kode: "UC-16",
    nama: "Melihat Detail Tugas",
    aktor: "Pengguna",
    deskripsi: "Pengguna melihat detail lengkap suatu tugas.",
    preCondition: "Pengguna telah login dan tugas milik pengguna.",
    normal: [
      { side: "aktor", text: "Menekan kartu tugas pada Kanban Board." },
      { side: "sistem", text: "Mengambil detail tugas dari basis data." },
      { side: "sistem", text: "Menampilkan Form Manajemen Tugas dalam mode penyuntingan berisi data tugas." },
    ],
    alt: [
      { code: "2.a", text: "Tugas tidak ditemukan — sistem menampilkan pesan Task not found." },
      { code: "2.b", text: "Tugas bukan milik pengguna — sistem menampilkan pesan Forbidden." },
    ],
    postCondition: "Detail tugas terlihat pada modal.",
  },
  {
    kode: "UC-17",
    nama: "Mengubah Tugas",
    aktor: "Pengguna",
    deskripsi: "Pengguna mengubah data tugas (judul, deskripsi, prioritas, tenggat).",
    preCondition: "Pengguna telah login dan tugas milik pengguna.",
    normal: [
      { side: "aktor", text: "Membuka detail tugas." },
      { side: "aktor", text: "Mengubah data pada Form Manajemen Tugas dan menekan Simpan." },
      { side: "sistem", text: "Memvalidasi data dan kepemilikan tugas." },
      { side: "sistem", text: "Menghitung ulang prioritas efektif bila tenggat atau prioritas berubah." },
      { side: "sistem", text: "Memperbarui data tugas pada basis data." },
      { side: "sistem", text: "Mencatat aktivitas TASK_UPDATED pada tabel activities." },
      { side: "sistem", text: "Memperbarui kartu tugas pada Kanban Board." },
    ],
    alt: [
      { code: "3.a", text: "Data tidak valid — sistem menampilkan pesan kesalahan validasi." },
      { code: "3.b", text: "Tugas bukan milik pengguna — sistem menolak dengan pesan Forbidden." },
    ],
    postCondition: "Data tugas diperbarui pada basis data dan tampilan.",
  },
  {
    kode: "UC-18",
    nama: "Menghapus Tugas",
    aktor: "Pengguna",
    deskripsi: "Pengguna menghapus tugas dari Kanban Board.",
    preCondition: "Pengguna telah login dan tugas milik pengguna.",
    normal: [
      { side: "aktor", text: "Membuka detail tugas." },
      { side: "aktor", text: "Menekan tombol Hapus dan mengonfirmasi." },
      { side: "sistem", text: "Memvalidasi kepemilikan tugas." },
      { side: "sistem", text: "Menghapus tugas dan merapatkan posisi tugas lain di kolom." },
      { side: "sistem", text: "Mencatat aktivitas TASK_DELETED." },
      { side: "sistem", text: "Menghapus kartu tugas dari Kanban Board." },
    ],
    alt: [
      { code: "3.a", text: "Tugas bukan milik pengguna — sistem menolak dengan pesan Forbidden." },
    ],
    postCondition: "Tugas terhapus permanen dari basis data.",
  },
  {
    kode: "UC-19",
    nama: "Memindahkan Antar Kolom",
    aktor: "Pengguna",
    deskripsi:
      "Pengguna memindahkan tugas dari satu kolom ke kolom lain pada Board yang sama melalui drag and drop.",
    preCondition: "Pengguna telah login dan tugas milik pengguna.",
    normal: [
      { side: "aktor", text: "Menarik kartu tugas dari kolom asal." },
      { side: "aktor", text: "Melepas kartu di kolom lain pada posisi tertentu." },
      { side: "sistem", text: "Memvalidasi kepemilikan tugas dan kolom tujuan." },
      { side: "sistem", text: "Merapatkan urutan tugas di kolom asal." },
      { side: "sistem", text: "Menyiapkan ruang dan menyisipkan tugas pada kolom tujuan." },
      { side: "sistem", text: "Mencatat aktivitas TASK_MOVED pada tabel activities." },
      { side: "sistem", text: "Memperbarui tampilan kolom asal dan tujuan." },
    ],
    alt: [
      { code: "3.a", text: "Kolom tujuan berada pada Board lain — sistem menolak dengan pesan Cannot move task to a column on another board." },
      { code: "3.b", text: "Kolom tujuan tidak ditemukan — sistem menolak dengan pesan Column not found." },
      { code: "3.c", text: "Tugas bukan milik pengguna — sistem menolak dengan pesan Forbidden." },
    ],
    postCondition: "Tugas berpindah ke kolom tujuan dan aktivitas tercatat.",
  },
  {
    kode: "UC-20",
    nama: "Mengurutkan Ulang Tugas",
    aktor: "Pengguna",
    deskripsi:
      "Pengguna mengubah urutan tugas dalam kolom yang sama melalui drag and drop.",
    preCondition: "Pengguna telah login dan tugas milik pengguna.",
    normal: [
      { side: "aktor", text: "Menarik kartu tugas dalam kolom yang sama." },
      { side: "aktor", text: "Melepas kartu pada posisi baru." },
      { side: "sistem", text: "Menggeser posisi tugas lain untuk memberi ruang." },
      { side: "sistem", text: "Memperbarui posisi tugas pada basis data." },
      { side: "sistem", text: "Mencatat aktivitas TASK_REORDERED pada tabel activities." },
    ],
    alt: [
      { code: "2.a", text: "Posisi baru sama dengan posisi lama — sistem mengabaikan operasi tanpa perubahan dan tanpa aktivitas baru." },
    ],
    postCondition: "Urutan tugas dalam kolom diperbarui.",
  },
  {
    kode: "UC-21",
    nama: "Memantau Status Tugas",
    aktor: "Pengguna",
    deskripsi:
      "Pengguna memantau posisi dan status tugas melalui tampilan Kanban Board.",
    preCondition: "Pengguna telah login dan memiliki minimal satu tugas.",
    normal: [
      { side: "aktor", text: "Membuka halaman Kanban Board." },
      { side: "sistem", text: "Menampilkan seluruh kolom dan kartu tugas." },
      { side: "aktor", text: "Melihat posisi tugas di kolom Todo, Doing, atau Done." },
    ],
    alt: [],
    postCondition: "Pengguna memahami status pengerjaan tiap tugas.",
  },
  {
    kode: "UC-22",
    nama: "Dashboard",
    aktor: "Pengguna",
    deskripsi: "Pengguna melihat ringkasan produktivitas pada halaman Dashboard.",
    preCondition: "Pengguna telah login.",
    normal: [
      { side: "aktor", text: "Membuka halaman Dashboard." },
      { side: "sistem", text: "Mengambil statistik agregat pengguna dan daftar Board terbaru." },
      { side: "sistem", text: "Menampilkan sapaan, kartu statistik, grafik tren dan distribusi status, serta daftar Board terbaru." },
    ],
    alt: [],
    postCondition: "Ringkasan produktivitas terlihat pada halaman Dashboard.",
  },
  {
    kode: "UC-23",
    nama: "Analitik",
    aktor: "Pengguna",
    deskripsi:
      "Pengguna melihat analitik produktivitas dengan pemfilteran per-Board dan rentang waktu.",
    preCondition: "Pengguna telah login.",
    normal: [
      { side: "aktor", text: "Membuka halaman Analytics." },
      { side: "aktor", text: "Memilih Board dan rentang waktu (7, 14, atau 30 hari)." },
      { side: "sistem", text: "Mengambil data analitik sesuai filter." },
      { side: "sistem", text: "Menampilkan kartu statistik dan grafik tren serta distribusi status." },
    ],
    alt: [],
    postCondition: "Data analitik sesuai filter terlihat pada halaman Analytics.",
  },
  {
    kode: "UC-24",
    nama: "Riwayat Aktivitas",
    aktor: "Pengguna",
    deskripsi:
      "Pengguna melihat riwayat aktivitas pekerjaannya pada sistem berupa garis waktu dan insight.",
    preCondition: "Pengguna telah login.",
    normal: [
      { side: "aktor", text: "Membuka halaman Activities." },
      { side: "sistem", text: "Mengambil daftar aktivitas terurut terbaru." },
      { side: "sistem", text: "Menampilkan kartu insight, filter, garis waktu, heatmap 8 minggu, distribusi aksi, dan distribusi per-Board." },
    ],
    alt: [
      { code: "2.a", text: "Pengguna belum melakukan aktivitas — sistem menampilkan empty state." },
    ],
    postCondition: "Riwayat aktivitas terlihat pada halaman Activities.",
  },
  {
    kode: "UC-25",
    nama: "Memperbarui Profil",
    aktor: "Pengguna",
    deskripsi: "Pengguna mengubah data profilnya (nama).",
    preCondition: "Pengguna telah login.",
    normal: [
      { side: "aktor", text: "Membuka halaman Profile." },
      { side: "aktor", text: "Mengubah nama pada Form Profil." },
      { side: "aktor", text: "Menekan tombol Simpan." },
      { side: "sistem", text: "Memvalidasi data profil." },
      { side: "sistem", text: "Memperbarui nama pengguna pada basis data." },
    ],
    alt: [
      { code: "4.a", text: "Data tidak valid — sistem menampilkan pesan kesalahan." },
    ],
    postCondition: "Data profil pengguna diperbarui pada basis data.",
  },
  {
    kode: "UC-26",
    nama: "Mengubah Kata Sandi",
    aktor: "Pengguna",
    deskripsi: "Pengguna mengubah kata sandi akunnya.",
    exception:
      "Akun yang didaftarkan melalui Google (provider='google') tidak dapat mengubah kata sandi karena tidak memiliki kata sandi lokal.",
    preCondition: "Pengguna telah login dengan akun yang didaftarkan melalui jalur email.",
    normal: [
      { side: "aktor", text: "Membuka halaman Profile." },
      { side: "aktor", text: "Mengisi kata sandi lama dan kata sandi baru pada Form Ganti Kata Sandi." },
      { side: "aktor", text: "Menekan tombol Simpan." },
      { side: "sistem", text: "Memvalidasi kata sandi lama menggunakan bcrypt." },
      { side: "sistem", text: "Mengamankan kata sandi baru dengan bcrypt dan menyimpannya." },
    ],
    alt: [
      { code: "4.a", text: "Kata sandi lama salah — sistem menampilkan pesan kesalahan." },
      { code: "4.b", text: "Akun terdaftar melalui Google — sistem menolak dengan pesan bahwa akun Google tidak dapat mengubah kata sandi." },
    ],
    postCondition: "Kata sandi pengguna diperbarui pada basis data.",
  },
];

// ── Content: BAB IV ───────────────────────────────────────────────────────────
push(h1("BAB IV"));
push(h1("ANALISIS DAN PERANCANGAN SISTEM"));

// ─── 4.1 Analisis Sistem ──────────────────────────────────────────────────────
push(h2("4.1 Analisis Sistem"));
push(
  para(
    "Pada bab ini diuraikan analisis dan perancangan aplikasi *tracking* tugas perkuliahan berbasis *web* dengan visualisasi *Kanban Board* untuk mahasiswa sesuai judul penelitian. Aplikasi yang dianalisis dan dirancang pada bab ini selanjutnya diberi nama **TaskFlow** — gabungan kata *task* (tugas) dan *flow* (alur) — yang mencerminkan pergerakan tugas antar kolom pada representasi *Kanban Board*. Selanjutnya penyebutan aplikasi maupun sistem TaskFlow pada laporan ini merujuk pada aplikasi yang dimaksud. Analisis dilakukan dengan meninjau kondisi pengelolaan tugas yang sedang berjalan di kalangan mahasiswa, mengidentifikasi kebutuhan sistem, dan menuangkannya ke dalam rancangan yang meliputi rancangan *use case*, rancangan alur proses, rancangan struktur data, serta rancangan antarmuka pengguna.",
  ),
);

// 4.1.1 Gambaran Umum
push(h3("4.1.1 Gambaran Umum"));
push(
  para(
    "Fenomena yang melatarbelakangi pengembangan sistem TaskFlow adalah semakin padatnya jadwal mahasiswa aktif — khususnya mahasiswa tingkat akhir yang bersamaan dengan menempuh perkuliahan juga menjalani aktivitas magang, kerja paruh waktu, maupun penelitian tugas akhir. Padatnya jadwal tersebut menyulitkan mahasiswa dalam memantau seluruh tugas perkuliahan yang memiliki tenggat waktu berbeda-beda dan lintas mata kuliah. Kondisi ini mendorong kecenderungan menunda pekerjaan (prokrastinasi) akibat tidak adanya alat bantu yang secara visual menampilkan status pengerjaan tugas: mana yang belum, sedang, maupun telah dikerjakan.",
  ),
);
push(
  para(
    "Permasalahan utama yang hendak diselesaikan oleh sistem adalah rendahnya visibilitas progres pengerjaan tugas mahasiswa. Alat bantu yang saat ini tersedia — mulai dari pencatatan manual, kalender bawaan perangkat, aplikasi daftar tugas generik, hingga aplikasi manajemen proyek tim — belum sepenuhnya menjawab kebutuhan pemantauan tugas secara perseorangan dengan representasi *Kanban*. Selain itu, mahasiswa juga membutuhkan sarana refleksi terhadap pola kerjanya sendiri untuk mengevaluasi produktivitas dari waktu ke waktu.",
  ),
);
push(
  para(
    "Tujuan sistem TaskFlow yang dikembangkan pada penelitian ini adalah menyediakan antarmuka *Kanban Board* yang mudah digunakan, memungkinkan mahasiswa mencatat tugas ke dalam *Board* yang dapat dikelompokkan sesuai mata kuliah atau kebutuhan tertentu, memantau progres melalui perpindahan status tugas antar kolom, serta memperoleh gambaran analitik mengenai pola penyelesaian tugas dan riwayat aktivitas kerjanya.",
  ),
);
push(
  para(
    "Sistem TaskFlow dibangun dengan arsitektur *client-server*. Sisi *server* menyediakan layanan *REST API* untuk seluruh operasi data, sedangkan sisi *client* berupa aplikasi *web* yang dapat diakses melalui peramban. Kedua sisi berkomunikasi menggunakan protokol HTTP dengan format pertukaran data JSON dan mekanisme autentikasi berbasis *JSON Web Token* (JWT).",
  ),
);

// 4.1.2 Analisis Sistem yang Berjalan
push(h3("4.1.2 Analisis Sistem yang Berjalan"));
push(
  para(
    "Sebelum merumuskan sistem yang akan dikembangkan, dilakukan analisis terhadap sistem yang sedang berjalan, yaitu cara dan alat bantu yang umum digunakan mahasiswa dalam mencatat dan memantau tugas perkuliahan saat ini. Analisis ini bertujuan mengidentifikasi keterbatasan dari praktik yang berjalan sehingga kebutuhan terhadap sistem baru dapat dirumuskan secara terukur.",
  ),
);
push(
  para(
    "Berdasarkan pengamatan, pencatatan tugas perkuliahan saat ini umumnya dilakukan melalui beberapa cara yang tidak terstandar. Pertama, pencatatan manual menggunakan buku catatan, kertas, maupun catatan lepas (*sticky notes*) yang ditempel pada meja kerja. Kedua, pemanfaatan aplikasi kalender bawaan perangkat seperti *Google Calendar* untuk menandai tenggat tugas dalam bentuk acara. Ketiga, penggunaan aplikasi daftar tugas (*to-do list*) generik seperti *Microsoft To Do*, *Google Keep*, maupun *Todoist* untuk menyimpan tugas dalam bentuk daftar bertanda centang. Keempat, penggunaan aplikasi catatan komprehensif seperti *Notion* atau *OneNote*. Kelima, sekadar mengandalkan pengingat dari kelompok pesan instan kelas seperti *WhatsApp* tanpa pencatatan personal.",
  ),
);
push(
  para(
    "Sebagian mahasiswa juga mencoba menggunakan aplikasi manajemen proyek bertipe *Kanban* yang ditujukan untuk tim, seperti *Trello*, *Asana*, atau *Jira*. Meskipun aplikasi tersebut memiliki konsep *Board* dan kolom yang sesuai dengan kebutuhan pemantauan tugas, fitur-fiturnya dirancang untuk kolaborasi tim sehingga memiliki banyak komponen yang tidak relevan bagi penggunaan perseorangan, seperti penugasan ke anggota lain, percakapan dalam tugas, integrasi pihak ketiga, serta peran dan izin akses. Kerumitan ini menambah beban kognitif dan menjadikan aplikasi tim kurang efisien untuk konteks penggunaan perseorangan oleh mahasiswa.",
  ),
);
push(
  para(
    "Dari sistem yang berjalan tersebut, dapat diidentifikasi sejumlah keterbatasan yang berulang. Pencatatan manual dan pesan instan tidak menyediakan visualisasi alur kerja sehingga mahasiswa sulit memperoleh gambaran progres secara sekilas. Aplikasi kalender hanya menampilkan tenggat tanpa membedakan status pengerjaan. Aplikasi daftar tugas generik menyajikan informasi dalam bentuk daftar linier tanpa mencerminkan tahapan pengerjaan. Aplikasi manajemen proyek bertipe *Kanban* terlalu kompleks untuk penggunaan perseorangan. Tidak satu pun dari alat bantu yang berjalan menyediakan analitik produktivitas berbasis perilaku pengguna sendiri.",
  ),
);
push(
  para(
    "Keterbatasan-keterbatasan tersebut menunjukkan adanya celah antara kebutuhan mahasiswa dan alat bantu yang tersedia saat ini. Mahasiswa membutuhkan alat bantu yang menggabungkan kesederhanaan aplikasi daftar tugas, visualisasi alur kerja khas *Kanban*, dan kemampuan analitik produktivitas, namun tetap dirancang khusus untuk penggunaan perseorangan tanpa kompleksitas kolaborasi tim. Kondisi inilah yang melatarbelakangi pengembangan sistem TaskFlow sebagaimana dijabarkan pada sub-bab berikutnya.",
  ),
);

// ─── 4.2 Analisis Kebutuhan Sistem ────────────────────────────────────────────
push(h2("4.2 Analisis Kebutuhan Sistem"));
push(
  para(
    "Analisis kebutuhan sistem dibagi menjadi dua kelompok, yaitu kebutuhan fungsional yang menjelaskan layanan-layanan yang wajib disediakan oleh sistem kepada pengguna, dan kebutuhan non-fungsional yang menjelaskan karakteristik operasional yang harus dipenuhi sistem seperti performa, keamanan, dan ketersediaan.",
  ),
);

push(h3("4.2.1 Kebutuhan Fungsional"));
push(
  para(
    "Kebutuhan fungsional mendefinisikan seluruh layanan, perilaku, dan kemampuan yang wajib disediakan oleh sistem kepada pengguna. Sistem TaskFlow memiliki tujuh kebutuhan fungsional utama sebagai berikut.",
  ),
);
kebutuhanFungsional.forEach((f, i) => {
  push(
    para(
      `${i + 1}. **${f.nama} (${f.kode}).** ${f.deskripsi}`,
    ),
  );
});

push(h3("4.2.2 Kebutuhan Non-Fungsional"));
push(
  para(
    "Kebutuhan non-fungsional menjelaskan karakteristik operasional dan batasan sistem di luar layanan fungsional. Sistem TaskFlow memiliki enam kebutuhan non-fungsional sebagai berikut.",
  ),
);
kebutuhanNonFungsional.forEach((f, i) => {
  push(
    para(
      `${i + 1}. **${f.nama} (${f.kode}).** ${f.deskripsi}`,
    ),
  );
});

// ─── 4.3 Perancangan Sistem ───────────────────────────────────────────────────
push(h2("4.3 Perancangan Sistem"));
push(
  para(
    "Perancangan sistem merupakan tahapan penerjemahan kebutuhan sistem menjadi model-model rancangan yang menjadi dasar implementasi. Tahapan perancangan sistem TaskFlow disusun secara berjenjang mulai dari perancangan interaksi antara aktor dan sistem, perancangan alur proses tiap fitur, hingga perancangan struktur data yang menyimpan informasi. Model-model yang digunakan pada perancangan sistem meliputi *Use Case Diagram* untuk menggambarkan interaksi aktor terhadap sistem, deskripsi *use case* untuk menjabarkan skenario tiap interaksi, *Activity Diagram* untuk menggambarkan alur proses tiap fitur utama secara berurutan, serta *Class Diagram* untuk menggambarkan struktur objek yang mendukung logika sistem. Pada tahap berikutnya, perancangan basis data (Sub-bab 4.4) melengkapi struktur objek dengan model persistensi data melalui *Entity Relationship Diagram* dan struktur tabel, sedangkan perancangan antarmuka (Sub-bab 4.5) menerjemahkan interaksi aktor menjadi tampilan halaman yang siap diimplementasikan.",
  ),
);

// 4.3.1 Use Case Diagram
push(h3("4.3.1 Use Case Diagram"));
push(
  para(
    "*Use Case Diagram* menggambarkan interaksi antara aktor dan sistem serta cakupan fungsionalitas yang tersedia. Sistem TaskFlow melibatkan satu aktor utama, yaitu **Pengguna**, yang mewakili mahasiswa pengguna aplikasi. Pengguna dapat berinteraksi dengan sistem melalui 26 *use case* yang dikelompokkan ke dalam enam paket berdasarkan kebutuhan fungsional, yaitu Autentikasi, Manajemen *Board*, Manajemen Kolom, Manajemen Tugas, Pemantauan & Analitik, dan Profil Pengguna. Pada *use case* Login Google, aktor juga berinteraksi dengan pihak ketiga yaitu **Google OAuth 2.0** sebagai penyedia autentikasi eksternal. Diagram *use case* sistem TaskFlow ditampilkan pada Gambar 4.1.",
  ),
);

push(imageEmbed("fig_4_1_use_case.png", PORTRAIT_CONTENT_INCHES, "new"));
push(figCaption("Gambar 4.1 Use Case Diagram Sistem TaskFlow"));

// 4.3.2 Deskripsi Use Case Diagram
push(h3("4.3.2 Deskripsi Use Case Diagram"));
push(
  para(
    "Berikut ini adalah deskripsi masing-masing dari 26 *use case* yang ditampilkan pada Gambar 4.1. Setiap *use case* dijabarkan dalam bentuk tabel yang memuat identitas *use case*, aktor yang terlibat, deskripsi singkat, *exception*, prakondisi, skenario normal (interaksi antara aktor dan sistem), skenario alternatif, serta pascakondisi.",
  ),
);

useCases.forEach((uc, idx) => {
  const tableNum = idx + 3; // Table numbering: 4.3, 4.4, ... 4.28
  push(para(`${idx + 1}. Deskripsi Use Case ${uc.nama}`));
  push(
    para(
      `*Use case* ${uc.nama} (${uc.kode}) menggambarkan interaksi ${
        uc.kode === "UC-03"
          ? "pengguna dan Google OAuth dengan sistem"
          : "pengguna dengan sistem"
      } dalam menjalankan skenario ${uc.nama.toLowerCase()}. Rincian *use case* ${uc.nama} ditampilkan pada Tabel 4.${tableNum}.`,
    ),
  );
  push(caption(`Tabel 4.${tableNum} Deskripsi Use Case ${uc.nama}`));
  push(makeUseCaseDetailTable(uc));
});

// 4.3.3 Activity Diagram
push(h3("4.3.3 Activity Diagram"));
push(
  para(
    "*Activity Diagram* menggambarkan alur langkah kerja setiap fitur utama sistem secara berurutan, mulai dari aksi awal pengguna hingga akhir proses. Setiap diagram menggunakan dua *swimlane*, yaitu **User** untuk merepresentasikan tindakan pengguna dan **Sistem** untuk merepresentasikan pemrosesan sisi *backend* aplikasi. Berikut ini adalah *Activity Diagram* untuk lima fitur utama sistem TaskFlow.",
  ),
);

push(para("1. Activity Diagram Registrasi"));
push(
  para(
    "*Activity Diagram* Registrasi menggambarkan alur pembuatan akun baru pada sistem, dimulai dari pengguna mengisi formulir registrasi hingga berhasil masuk ke *Dashboard*. Alur registrasi ditampilkan pada Gambar 4.2.",
  ),
);
push(imageEmbed("fig_4_3_3_1_activity_registrasi.png", PORTRAIT_CONTENT_INCHES, "new"));
push(figCaption("Gambar 4.2 Activity Diagram Registrasi"));

push(para("2. Activity Diagram Login"));
push(
  para(
    "*Activity Diagram* Login menggambarkan alur autentikasi pengguna dengan dua jalur yang tersedia, yaitu jalur berbasis email dan kata sandi maupun jalur berbasis *Google OAuth 2.0*. Alur *login* ditampilkan pada Gambar 4.3.",
  ),
);
push(imageEmbed("fig_4_3_3_2_activity_login.png", PORTRAIT_CONTENT_INCHES, "new"));
push(figCaption("Gambar 4.3 Activity Diagram Login"));

push(para("3. Activity Diagram Kelola Workspace"));
push(
  para(
    "*Activity Diagram* Kelola *Workspace* menggambarkan alur pembuatan, penyuntingan nama, dan penghapusan *Board*. Alur ini menampilkan pemilihan operasi di awal, yang kemudian bercabang ke logika masing-masing sebelum kembali menyatu pada pembaruan tampilan. Alur kelola *Workspace* ditampilkan pada Gambar 4.4.",
  ),
);
push(imageEmbed("fig_4_3_3_3_activity_kelola_workspace.png", PORTRAIT_CONTENT_INCHES, "new"));
push(figCaption("Gambar 4.4 Activity Diagram Kelola Workspace"));

push(para("4. Activity Diagram Kelola Tugas"));
push(
  para(
    "*Activity Diagram* Kelola Tugas menggambarkan alur CRUD tugas pada *Board*. Setelah pemilihan operasi dan validasi otorisasi, sistem menjalankan logika sesuai jenis operasi (Buat, Ubah, atau Hapus) serta mencatat aktivitas pada riwayat *Board*. Alur kelola tugas ditampilkan pada Gambar 4.5.",
  ),
);
push(imageEmbed("fig_4_3_3_4_activity_kelola_tugas.png", PORTRAIT_CONTENT_INCHES, "new"));
push(figCaption("Gambar 4.5 Activity Diagram Kelola Tugas"));

push(para("5. Activity Diagram Perubahan Status Tugas"));
push(
  para(
    "*Activity Diagram* Perubahan Status Tugas menggambarkan alur perpindahan tugas antar kolom pada *Kanban Board* maupun pengurutan ulang posisi tugas dalam kolom yang sama. Sistem membedakan kedua operasi tersebut melalui pengecekan apakah kolom tujuan sama dengan kolom asal. Alur perubahan status tugas ditampilkan pada Gambar 4.6.",
  ),
);
push(imageEmbed("fig_4_3_3_5_activity_perubahan_status_tugas.png", PORTRAIT_CONTENT_INCHES, "new"));
push(figCaption("Gambar 4.6 Activity Diagram Perubahan Status Tugas"));

// 4.3.8 Class Diagram
push(h3("4.3.8 Class Diagram"));
push(
  para(
    "*Class Diagram* menggambarkan struktur objek yang mendukung logika sistem beserta relasi antar objek. Kelas-kelas utama pada sistem TaskFlow meliputi *User* (pengguna), *RefreshToken* (sesi *login*), *Board* (*Workspace*), *Column* (kolom pada *Board*), *Task* (tugas), dan *Activity* (catatan aktivitas). Selain kelas-kelas tersebut, terdapat tiga enumerasi (*TaskPriority*, *ColumnType*, *ActivityAction*) yang membatasi nilai atribut tertentu. *Class Diagram* sistem TaskFlow ditampilkan pada Gambar 4.7.",
  ),
);
push(imageEmbed("fig_4_7_class_diagram.png", PORTRAIT_CONTENT_INCHES, "old"));
push(figCaption("Gambar 4.7 Class Diagram Sistem TaskFlow"));

// ─── 4.4 Perancangan Basis Data ───────────────────────────────────────────────
push(h2("4.4 Perancangan Basis Data"));
push(
  para(
    "Perancangan basis data merupakan penerjemahan struktur data yang telah didefinisikan pada *Class Diagram* menjadi model persistensi berbentuk tabel-tabel relasional. Sistem TaskFlow menggunakan basis data PostgreSQL yang diakses melalui *Object Relational Mapping* (ORM) Prisma. Perancangan basis data terdiri atas dua bagian, yaitu *Entity Relationship Diagram* (ERD) yang menggambarkan relasi antar entitas, dan struktur tabel yang menjabarkan atribut, tipe data, dan batasan tiap tabel.",
  ),
);

push(h3("4.4.1 Entity Relationship Diagram"));
push(
  para(
    "*Entity Relationship Diagram* (ERD) menggambarkan relasi antar entitas beserta kardinalitasnya menggunakan notasi *Crow's Foot*. Sistem TaskFlow terdiri atas enam entitas utama, yaitu *users*, *refresh_tokens*, *boards*, *columns*, *tasks*, dan *activities*. Relasi antar entitas dirancang dengan mekanisme *cascade delete* pada relasi kepemilikan (*users* → *boards* → *columns* → *tasks*) untuk menjaga konsistensi data ketika entitas induk dihapus. Diagram ERD sistem TaskFlow ditampilkan pada Gambar 4.8.",
  ),
);
push(imageEmbed("fig_4_8_erd.png", PORTRAIT_CONTENT_INCHES, "old"));
push(figCaption("Gambar 4.8 Entity Relationship Diagram Sistem TaskFlow"));

push(h3("4.4.2 Struktur Tabel"));
push(
  para(
    "Struktur tabel sistem TaskFlow beserta tipe data dan keterangan tiap kolom dijabarkan pada tabel-tabel berikut. Kolom bertipe UUID digunakan sebagai kunci primer untuk menghindari kolisi identitas pada sistem terdistribusi. Kolom *createdAt* dan *updatedAt* dikelola secara otomatis oleh Prisma. Batasan *unique* diterapkan pada kolom yang harus bernilai tunggal (misalnya email pengguna dan token sesi).",
  ),
);

const tableStructWidths = [24, 20, 56];
const structHeaders = ["Kolom", "Tipe Data", "Keterangan"];

// Table numbering continues from Deskripsi UC (last was 4.28)
const strukturTabelStart = 29;

push(caption(`Tabel 4.${strukturTabelStart} Struktur Tabel users`));
push(
  makeTable(
    structHeaders,
    [
      ["id", "UUID", "Kunci primer, dihasilkan otomatis (`gen_random_uuid()`)."],
      ["email", "VARCHAR", "Alamat email pengguna, bersifat *unique*."],
      ["password", "VARCHAR (nullable)", "*Hash bcrypt* kata sandi. Bernilai `NULL` untuk akun *Google*."],
      ["name", "VARCHAR (nullable)", "Nama tampilan pengguna."],
      ["provider", "VARCHAR", "Sumber akun: `local` atau `google` (default `local`)."],
      ["googleId", "VARCHAR (nullable, unique)", "Identitas Google *sub* claim untuk akun OAuth."],
      ["avatarUrl", "VARCHAR (nullable)", "URL foto profil pengguna."],
      ["createdAt", "TIMESTAMP", "Waktu pembuatan akun."],
      ["updatedAt", "TIMESTAMP", "Waktu pembaruan terakhir."],
    ],
    tableStructWidths,
  ),
);

push(caption(`Tabel 4.${strukturTabelStart + 1} Struktur Tabel refresh_tokens`));
push(
  makeTable(
    structHeaders,
    [
      ["id", "UUID", "Kunci primer."],
      ["token", "VARCHAR", "Nilai *refresh token*, bersifat *unique*."],
      ["userId", "UUID", "*Foreign key* ke `users.id` (*ON DELETE CASCADE*)."],
      ["ip", "VARCHAR", "Alamat IP pengguna saat sesi dibuat."],
      ["device", "VARCHAR", "*User agent* perangkat pengguna."],
      ["createdAt", "TIMESTAMP", "Waktu pembuatan token."],
      ["expiresAt", "TIMESTAMP", "Waktu kadaluarsa token (default 7 hari)."],
      ["revoked", "BOOLEAN", "Penanda apakah token telah dicabut (default `false`)."],
    ],
    tableStructWidths,
  ),
);

push(caption(`Tabel 4.${strukturTabelStart + 2} Struktur Tabel boards`));
push(
  makeTable(
    structHeaders,
    [
      ["id", "UUID", "Kunci primer."],
      ["name", "VARCHAR", "Nama *Board*, panjang maksimal 100 karakter."],
      ["userId", "UUID", "*Foreign key* ke `users.id` (*ON DELETE CASCADE*)."],
      ["createdAt", "TIMESTAMP", "Waktu pembuatan *Board*."],
      ["updatedAt", "TIMESTAMP", "Waktu pembaruan terakhir."],
    ],
    tableStructWidths,
  ),
);

push(caption(`Tabel 4.${strukturTabelStart + 3} Struktur Tabel columns`));
push(
  makeTable(
    structHeaders,
    [
      ["id", "UUID", "Kunci primer."],
      ["name", "VARCHAR", "Nama kolom (misalnya *Todo*, *Doing*, *Done*)."],
      ["position", "INTEGER", "Urutan kolom pada *Board* (0-indexed)."],
      ["type", "ColumnType", "Peran semantik kolom: `TODO`, `IN_PROGRESS`, atau `DONE`."],
      ["boardId", "UUID", "*Foreign key* ke `boards.id` (*ON DELETE CASCADE*)."],
    ],
    tableStructWidths,
  ),
);

push(caption(`Tabel 4.${strukturTabelStart + 4} Struktur Tabel tasks`));
push(
  makeTable(
    structHeaders,
    [
      ["id", "UUID", "Kunci primer."],
      ["title", "VARCHAR", "Judul tugas, panjang maksimal 200 karakter."],
      ["description", "TEXT (nullable)", "Deskripsi tugas."],
      ["priority", "TaskPriority", "Prioritas efektif: `LOW`, `MEDIUM`, atau `HIGH`. Dapat naik otomatis berdasarkan tenggat."],
      ["basePriority", "TaskPriority", "Prioritas asli yang dipilih pengguna."],
      ["position", "INTEGER", "Urutan tugas dalam kolom (0-indexed)."],
      ["dueDate", "TIMESTAMP (nullable)", "Tenggat waktu tugas."],
      ["columnId", "UUID", "*Foreign key* ke `columns.id` (*ON DELETE CASCADE*)."],
      ["createdAt", "TIMESTAMP", "Waktu pembuatan tugas."],
      ["updatedAt", "TIMESTAMP", "Waktu pembaruan terakhir."],
    ],
    tableStructWidths,
  ),
);

push(caption(`Tabel 4.${strukturTabelStart + 5} Struktur Tabel activities`));
push(
  makeTable(
    structHeaders,
    [
      ["id", "UUID", "Kunci primer."],
      ["action", "ActivityAction", "Jenis aksi: `TASK_CREATED`, `TASK_UPDATED`, `TASK_MOVED`, `TASK_DELETED`, atau `TASK_REORDERED`."],
      ["metadata", "JSONB (nullable)", "Data tambahan spesifik per aksi (misalnya `fromColumnId`, `toColumnId`)."],
      ["boardId", "UUID", "*Foreign key* ke `boards.id` (*ON DELETE CASCADE*)."],
      ["taskId", "UUID (nullable)", "*Foreign key* ke `tasks.id` (*ON DELETE SET NULL*)."],
      ["createdAt", "TIMESTAMP", "Waktu terjadinya aktivitas."],
    ],
    tableStructWidths,
  ),
);

// ─── 4.5 Perancangan Antarmuka ────────────────────────────────────────────────
push(h2("4.5 Perancangan Antarmuka"));
push(
  para(
    "Perancangan antarmuka merupakan tahap penerjemahan interaksi pengguna dari *Use Case Diagram* dan *Activity Diagram* menjadi tampilan halaman yang siap diimplementasikan pada sisi *frontend*. Setiap halaman dirancang dengan memperhatikan tujuan penggunaan, komponen utama yang mendukung interaksi, dan deskripsi rancangan visualnya.",
  ),
);

push(h3("4.5.1 Halaman Registrasi"));
push(
  para(
    "Halaman Registrasi bertujuan menyediakan formulir pembuatan akun baru bagi pengunjung yang belum memiliki akun pada sistem TaskFlow. Komponen utama halaman ini terdiri atas judul halaman, *field* nama, *field* email, *field* kata sandi, tombol *Daftar* sebagai aksi utama, serta tautan menuju halaman *Login* bagi pengunjung yang telah memiliki akun. Rancangan visual halaman menempatkan formulir pada bagian tengah layar dengan ukuran yang cukup untuk terlihat pada perangkat *desktop* maupun *mobile*. Validasi *inline* ditampilkan pada tiap *field* sesuai ketentuan (nama 3–30 karakter alfanumerik dan garis bawah, email berformat valid, kata sandi minimal 8 karakter) untuk memberi umpan balik segera kepada pengguna sebelum permintaan dikirim ke sistem. Rancangan Halaman Registrasi ditampilkan pada Gambar 4.9.",
  ),
);

push(h3("4.5.2 Halaman Login"));
push(
  para(
    "Halaman *Login* bertujuan menyediakan mekanisme masuk bagi pengguna yang telah memiliki akun. Halaman ini memuat dua jalur autentikasi yang berdampingan, yaitu formulir email dan kata sandi sebagai jalur utama, serta tombol *Login dengan Google* sebagai jalur alternatif menggunakan *Google OAuth 2.0*. Komponen utama halaman terdiri atas judul halaman, *field* email, *field* kata sandi, tombol *Masuk*, tombol *Login dengan Google*, serta tautan menuju halaman Registrasi. Pemisahan visual antara kedua jalur ditampilkan dengan pembatas horizontal berlabel *or* atau *atau* agar pengguna dapat memilih jalur dengan jelas. Rancangan Halaman *Login* ditampilkan pada Gambar 4.10.",
  ),
);

push(h3("4.5.3 Halaman Workspace"));
push(
  para(
    "Halaman *Workspace* bertujuan menampilkan seluruh *Board* yang dimiliki pengguna beserta kontrol untuk melakukan operasi manajemen *Board* (buat, ubah nama, hapus). Komponen utama halaman terdiri atas *header* dengan judul halaman dan tombol *New Board*, kotak pencarian untuk menyaring *Board* berdasarkan nama, *grid* kartu *Board* dengan menu konteks pada tiap kartu untuk operasi *rename* dan *delete*, serta pesan *empty state* ketika pengguna belum memiliki *Board* sama sekali. Rancangan visual menggunakan *grid* responsif yang menyesuaikan jumlah kolom berdasarkan lebar layar. Rancangan Halaman *Workspace* ditampilkan pada Gambar 4.11.",
  ),
);

push(h3("4.5.4 Halaman Kanban Board"));
push(
  para(
    "Halaman *Kanban Board* bertujuan menampilkan kolom-kolom status beserta kartu tugas pada satu *Board* yang dipilih, serta menyediakan interaksi *drag and drop* untuk perpindahan status dan pengurutan tugas. Komponen utama halaman terdiri atas *header* Board dengan nama *Board* dan tombol menu untuk operasi *Board* (ubah nama, hapus), area kolom-kolom yang tersusun horizontal, kartu tugas pada tiap kolom dengan indikator prioritas dan tenggat, tombol *Add task* pada setiap kolom, serta indikator visual saat kartu sedang ditarik. Rancangan visual mengedepankan kejelasan kolom-kolom sebagai wilayah *drop target* dengan jarak antar kolom yang cukup lebar. Rancangan Halaman *Kanban Board* ditampilkan pada Gambar 4.12.",
  ),
);

push(h3("4.5.5 Form Manajemen Tugas"));
push(
  para(
    "Form Manajemen Tugas bertujuan menyediakan antarmuka penyuntingan data tugas, baik untuk membuat tugas baru maupun mengubah tugas yang sudah ada. Form ini ditampilkan dalam bentuk jendela *modal* di atas halaman *Kanban Board* sehingga pengguna tidak berpindah halaman. Komponen utama Form Manajemen Tugas terdiri atas *field* judul, *field* deskripsi, kontrol pemilihan prioritas dengan tiga pilihan (*Low*, *Medium*, *High*), kontrol pemilihan tenggat waktu, tombol *Simpan* dan *Batal* pada bagian bawah, serta tombol *Hapus* yang hanya muncul pada mode penyuntingan. Rancangan visual Form Manajemen Tugas ditampilkan pada Gambar 4.13.",
  ),
);

// ── Finalize sections ────────────────────────────────────────────────────────
flushSection();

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
  sections: sections.map((s) => ({
    properties: {
      page: {
        margin: s.orientation === "landscape" ? LANDSCAPE_MARGIN : PORTRAIT_MARGIN,
        size:
          s.orientation === "landscape"
            ? { orientation: PageOrientation.LANDSCAPE }
            : { orientation: PageOrientation.PORTRAIT },
      },
    },
    children: s.children,
  })),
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
const totalBlocks = sections.reduce((sum, s) => sum + s.children.length, 0);
console.log(
  `✓ DOCX saved → ${writePath} (${sizeKB} KB, ${sections.length} sections, ${totalBlocks} blocks)`,
);
console.log(`  Total use cases: ${useCases.length}`);
