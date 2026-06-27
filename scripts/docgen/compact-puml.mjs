// Inject compact-layout skinparam settings into every diagram .puml so the
// rendered PNG/SVG packs more content per page and stays readable when
// printed at A4 size on a low-end public printer.

import { readFileSync, writeFileSync, readdirSync } from "fs";
import { resolve } from "path";

const DIR = resolve(import.meta.dirname, "../../.docs/diagrams");

const COMPACT_BLOCK = `skinparam defaultFontSize 10
skinparam defaultFontName "Times New Roman"
skinparam nodesep 6
skinparam ranksep 8
skinparam padding 1
skinparam roundCorner 3
skinparam ActivityFontSize 10
skinparam ActivityDiamondFontSize 10
skinparam ActivityArrowFontSize 9
skinparam SwimlaneTitleFontSize 10
skinparam NoteFontSize 9
skinparam minClassWidth 0`;

const files = readdirSync(DIR).filter((f) => f.endsWith(".puml"));

for (const f of files) {
  const path = resolve(DIR, f);
  let src = readFileSync(path, "utf8");

  // Drop any prior defaultFontSize / nodesep / ranksep / padding / Activity*
  // skinparam lines so we get a clean, single canonical compact block.
  src = src
    .replace(/^\s*skinparam\s+defaultFontSize\s+\d+\s*$/gim, "")
    .replace(/^\s*skinparam\s+defaultFontName[^\n]*$/gim, "")
    .replace(/^\s*skinparam\s+nodesep\s+\d+\s*$/gim, "")
    .replace(/^\s*skinparam\s+ranksep\s+\d+\s*$/gim, "")
    .replace(/^\s*skinparam\s+padding\s+\d+\s*$/gim, "")
    .replace(/^\s*skinparam\s+roundCorner\s+\d+\s*$/gim, "")
    .replace(/^\s*skinparam\s+ActivityFontSize\s+\d+\s*$/gim, "")
    .replace(/^\s*skinparam\s+ActivityDiamondFontSize\s+\d+\s*$/gim, "")
    .replace(/^\s*skinparam\s+ActivityArrowFontSize\s+\d+\s*$/gim, "")
    .replace(/^\s*skinparam\s+SwimlaneTitleFontSize\s+\d+\s*$/gim, "")
    .replace(/^\s*skinparam\s+NoteFontSize\s+\d+\s*$/gim, "");

  // Insert the compact block right after the shadowing-off skinparam line.
  if (src.includes("skinparam shadowing false")) {
    src = src.replace(
      /skinparam shadowing false\s*\n/,
      `skinparam shadowing false\n${COMPACT_BLOCK}\n`,
    );
  } else {
    // Fallback: insert at the very top after @startuml line.
    src = src.replace(/(@startuml[^\n]*\n)/, `$1${COMPACT_BLOCK}\n`);
  }

  // Collapse any runs of >2 blank lines created by the replaces.
  src = src.replace(/\n{3,}/g, "\n\n");

  writeFileSync(path, src, "utf8");
  console.log(`✓ ${f}`);
}

console.log(`\nUpdated ${files.length} .puml files.`);
