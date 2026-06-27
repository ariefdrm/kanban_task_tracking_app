import mammoth from "mammoth";

const result = await mammoth.convertToHtml({
  path: "../../.docs/BAB_IV_revisi.docx",
});

const html = result.value;
// Strip base64 image data so we can scan the structure.
const stripped = html.replace(/<img[^>]+>/g, "<IMG/>");

// Count figures and headings
const gambarMatches = stripped.match(/Gambar\s+\d+\.\d+[a-z]?/g) || [];
const h1s = stripped.match(/<h1>/g) || [];
const h2s = stripped.match(/<h2>/g) || [];
const h3s = stripped.match(/<h3>/g) || [];
const tables = stripped.match(/<table/g) || [];
const imgs = stripped.match(/<IMG\/>/g) || [];

console.log("=== BAB_IV_revisi.docx structure ===");
console.log(`H1: ${h1s.length}`);
console.log(`H2: ${h2s.length}`);
console.log(`H3: ${h3s.length}`);
console.log(`Tables: ${tables.length}`);
console.log(`Images: ${imgs.length}`);
console.log(`Figure captions: ${gambarMatches.length}`);
console.log(`Captions list: ${[...new Set(gambarMatches)].join(", ")}`);

if (result.messages.length) {
  console.log("\nmammoth messages:", result.messages.slice(0, 3));
}
