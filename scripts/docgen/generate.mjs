// Generates BAB_IV_revisi.docx by reading the extracted HTML of the existing
// DOCX and rebuilding it with the 14 new PlantUML-rendered diagrams.
//
// Print-readability strategy (A4, low-end public printer):
//
//   - Diagrams embed as SVG (vector) with a PNG fallback, so strokes/text stay
//     sharp at any zoom/print resolution.
//
//   - The use case diagram (4.1) is wide-format; we drop it on a dedicated
//     landscape section so it can render at full readable size.
//
//   - Every other diagram is fit to the page-content width (6"); we DO NOT cap
//     the height. Activity diagrams have a tall aspect ratio (~1:3) and any
//     attempt to compress them onto a single page shrinks the text to ~4pt,
//     which is illegible when printed on a public printer. We accept that a
//     tall diagram may span more than one page — the trade-off is that the
//     text remains at native PlantUML size and is legible after print.
//
//   - Each diagram starts on a fresh page (pageBreakBefore on the figure
//     caption) so it isn't sliced mid-flow by an adjacent paragraph.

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
import * as cheerio from "cheerio";

// ── Config ────────────────────────────────────────────────────────────────────
const FONT = "Times New Roman";
const SIZE_BODY = 24; // half-points → 12pt
const SIZE_H1 = 28; // 14pt
const SIZE_H2 = 26; // 13pt
const SIZE_H3 = 24; // 12pt
const LINE_SPACING = { line: 480, lineRule: "auto" }; // double spacing

// Standar skripsi: A4 dengan margin top 4cm, left 4cm, right 3cm, bottom 3cm.
// 1cm = 0.3937", 4cm = 1.5748", 3cm = 1.1811".
const PORTRAIT_MARGIN = {
  top: convertInchesToTwip(1.5748),
  right: convertInchesToTwip(1.1811),
  bottom: convertInchesToTwip(1.1811),
  left: convertInchesToTwip(1.5748),
};

// Landscape menggunakan margin fisik yang sama (binding tetap di sisi panjang
// kertas). Word menerapkan top/bottom/left/right relatif ke orientasi halaman.
const LANDSCAPE_MARGIN = {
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

const DIAGRAMS_DIR = resolve(import.meta.dirname, "../../.docs/diagrams");
const HTML_PATH = resolve(import.meta.dirname, "extracted.html");
const OUT_PATH = resolve(import.meta.dirname, "../../.docs/BAB_IV_revisi_2swimlane.docx");

// Portrait content width: A4 8.27" minus 4cm+3cm margins (1.575"+1.181") = 5.51".
const PORTRAIT_CONTENT_INCHES = 5.51;
// Landscape content width: A4 panjang 11.69" minus 4cm+3cm = 8.94".
const LANDSCAPE_CONTENT_INCHES = 8.94;

// Which figures get a landscape page section to themselves. Activity diagrams
// (4.2-4.6) di-render landscape karena rasio aspek vertikalnya tidak muat
// A4 portrait dengan teks terbaca. 4.1 use case juga wide-format.
const LANDSCAPE_FIGURES = new Set([
  "4.1",
  "4.2",
  "4.3",
  "4.4",
  "4.5",
  "4.6a",
  "4.6b",
]);

const FIGURE_MAP = {
  "4.1": [{ file: "fig_4_1_use_case.png", caption: "Gambar 4.1 Use Case Diagram Sistem TaskFlow" }],
  "4.2": [{ file: "fig_4_2_activity_register.png", caption: "Gambar 4.2 Activity Diagram Registrasi Pengguna (POST /auth/register)" }],
  "4.3": [
    { file: "fig_4_3a_activity_login_email.png", caption: "Gambar 4.3a Activity Diagram Login Email & Kata Sandi (POST /auth/login)" },
    { file: "fig_4_3b_activity_login_google.png", caption: "Gambar 4.3b Activity Diagram Login Google OAuth 2.0" },
  ],
  "4.4": [
    { file: "fig_4_4a_activity_board_create.png", caption: "Gambar 4.4a Activity Diagram Membuat Board (POST /boards)" },
    { file: "fig_4_4b_activity_board_rename.png", caption: "Gambar 4.4b Activity Diagram Mengubah Nama Board (PATCH /boards/:id)" },
    { file: "fig_4_4c_activity_board_delete.png", caption: "Gambar 4.4c Activity Diagram Menghapus Board (DELETE /boards/:id)" },
  ],
  "4.5": [
    { file: "fig_4_5a_activity_task_create.png", caption: "Gambar 4.5a Activity Diagram Membuat Tugas (POST /tasks)" },
    { file: "fig_4_5b_activity_task_edit.png", caption: "Gambar 4.5b Activity Diagram Mengubah Tugas (PATCH /tasks/:id)" },
    { file: "fig_4_5c_activity_task_delete.png", caption: "Gambar 4.5c Activity Diagram Menghapus Tugas (DELETE /tasks/:id)" },
  ],
  "4.6a": [{ file: "fig_4_6a_activity_move.png", caption: "Gambar 4.6a Activity Diagram Memindahkan Tugas Antar Kolom (POST /tasks/:id/move)" }],
  "4.6b": [{ file: "fig_4_6b_activity_reorder.png", caption: "Gambar 4.6b Activity Diagram Mengurutkan Ulang Tugas dalam Kolom (POST /tasks/:id/reorder)" }],
  "4.7": [{ file: "fig_4_7_class_diagram.png", caption: "Gambar 4.7 Class Diagram Sistem TaskFlow" }],
  "4.8": [{ file: "fig_4_8_erd.png", caption: "Gambar 4.8 Entity Relationship Diagram Sistem TaskFlow" }],
};

// ── Helpers ───────────────────────────────────────────────────────────────────

function runText(text, opts = {}) {
  return new TextRun({ text, font: FONT, size: SIZE_BODY, ...opts });
}

function para(text, opts = {}) {
  return new Paragraph({
    children: [runText(text, opts)],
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

function wireframePlaceholder(text) {
  return new Paragraph({
    children: [
      new TextRun({ text, font: FONT, size: SIZE_BODY, italics: true, color: "888888" }),
    ],
    alignment: AlignmentType.CENTER,
    spacing: { before: 120, after: 240 },
  });
}

function makeCell(text, opts = {}) {
  const { bold = false, shading = null, width = null } = opts;
  return new TableCell({
    width: width ? { size: width, type: WidthType.PERCENTAGE } : undefined,
    shading: shading ? { fill: shading, type: "clear" } : undefined,
    borders: BORDER,
    children: [
      new Paragraph({
        children: [new TextRun({ text: String(text), font: FONT, size: SIZE_BODY, bold })],
        spacing: { line: 280, lineRule: "auto" },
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
      makeCell(h, { bold: true, shading: "E0E0E0", width: colWidth[i] }),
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

// Embed a diagram as SVG (vector) with a PNG fallback. `containerWidthInches`
// drives the scaling target; height is whatever proportion needs to be.
function imageEmbed(filenamePng, containerWidthInches) {
  const pngPath = resolve(DIAGRAMS_DIR, filenamePng);
  const svgPath = pngPath.replace(/\.png$/i, ".svg");
  const pngData = readFileSync(pngPath);
  const svgData = readFileSync(svgPath);

  const { width: srcW, height: srcH } = imageSize(pngData);
  const maxWidthPx = containerWidthInches * 96; // 96 DPI baseline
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
    pageBreakBefore: true,
  });
}

// ── HTML walker ───────────────────────────────────────────────────────────────

const html = readFileSync(HTML_PATH, "utf8");
const $ = cheerio.load(html);

function detectFigureCaption(text) {
  const m = text.match(/^Gambar\s+(\d+\.\d+[a-z]?)\b/i);
  return m ? m[1] : null;
}

function rewriteFigureReferences(text) {
  return text
    .replace(/Gambar\s+4\.3(?![a-z\d])/g, "Gambar 4.3a/4.3b")
    .replace(/Gambar\s+4\.4(?![a-z\d])/g, "Gambar 4.4a/4.4b/4.4c")
    .replace(/Gambar\s+4\.5(?![a-z\d])/g, "Gambar 4.5a/4.5b/4.5c");
}

function parseTable($tbl) {
  const rows = [];
  $tbl.find("tr").each((_, tr) => {
    const cells = [];
    $(tr)
      .find("th, td")
      .each((__, cell) => {
        cells.push($(cell).text().trim());
      });
    rows.push(cells);
  });
  if (rows.length === 0) return null;
  return { headers: rows[0], body: rows.slice(1) };
}

// ── Section builder ───────────────────────────────────────────────────────────
//
// We collect each block into the *current* section's children. When we hit a
// figure caption marked as landscape, we end the current portrait section,
// open a landscape section for the figure + caption, then open a fresh
// portrait section. The result is a 3+ section document where orientation
// changes line up exactly with the wide diagrams.

const sections = [];
let current = { orientation: "portrait", children: [] };

function flushSection() {
  if (current.children.length === 0) return;
  sections.push(current);
  current = { orientation: "portrait", children: [] };
}

function emitLandscapeFigure(entries) {
  // End current portrait section.
  flushSection();
  // Open landscape section.
  current = { orientation: "landscape", children: [] };
  for (const { file, caption: cap } of entries) {
    current.children.push(imageEmbed(file, LANDSCAPE_CONTENT_INCHES));
    current.children.push(figCaption(cap));
  }
  flushSection();
  // Continue in portrait.
  current = { orientation: "portrait", children: [] };
}

const body = $("body").length ? $("body").children() : $.root().children();

body.each((_, el) => {
  const tag = el.tagName;
  const $el = $(el);

  if (tag === "h1") {
    const t = $el.text().trim();
    if (t) current.children.push(h1(t));
    return;
  }
  if (tag === "h2") {
    const t = $el.text().trim();
    if (t) current.children.push(h2(t));
    return;
  }
  if (tag === "h3") {
    const t = $el.text().trim();
    if (t) current.children.push(h3(t));
    return;
  }

  if (tag === "table") {
    const parsed = parseTable($el);
    if (parsed) current.children.push(makeTable(parsed.headers, parsed.body));
    return;
  }

  if (tag === "p") {
    const onlyImg = $el.children().length === 1 && $el.children().first().is("img") && $el.text().trim() === "";
    if (onlyImg) return; // drop old embedded image; new one comes in via caption

    const fullText = $el.text().trim();

    const figKey = detectFigureCaption(fullText);
    if (figKey) {
      if (/^4\.(9|1[0-3])$/.test(figKey)) {
        current.children.push(wireframePlaceholder(`[${fullText} — sisipkan wireframe di sini]`));
        return;
      }
      const entries = FIGURE_MAP[figKey];
      if (entries) {
        if (LANDSCAPE_FIGURES.has(figKey)) {
          emitLandscapeFigure(entries);
        } else {
          for (const { file, caption: cap } of entries) {
            current.children.push(imageEmbed(file, PORTRAIT_CONTENT_INCHES));
            current.children.push(figCaption(cap));
          }
        }
        return;
      }
      current.children.push(figCaption(fullText));
      return;
    }

    if (/^Tabel\s+\d/.test(fullText)) {
      current.children.push(caption(fullText));
      return;
    }

    current.children.push(para(rewriteFigureReferences(fullText)));
  }
});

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
        size: s.orientation === "landscape"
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
    console.warn(`! ${OUT_PATH} is locked (open in Word). Wrote to ${writePath} instead.`);
  } else {
    throw err;
  }
}
const sizeKB = (buffer.length / 1024).toFixed(1);
const totalBlocks = sections.reduce((sum, s) => sum + s.children.length, 0);
console.log(
  `✓ DOCX saved → ${writePath} (${sizeKB} KB, ${sections.length} sections, ${totalBlocks} blocks)`,
);
console.log(
  `  Sections: ${sections.map((s) => `${s.orientation}(${s.children.length})`).join(" → ")}`,
);
