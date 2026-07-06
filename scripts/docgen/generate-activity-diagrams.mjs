// Generates 26 activity diagram .puml files, one per Use Case, into
// .docs/diagrams-v2/. Diagrams follow the 2-swimlane (User / Sistem) format
// per advisor's instruction. Each diagram is derived from the UC's normal
// flow + a single validation decision node that surfaces the alt flow.

import { writeFileSync } from "fs";
import { resolve } from "path";
import { useCases } from "./uc-data.mjs";

const OUT_DIR = resolve(import.meta.dirname, "../../.docs/diagrams-v2");

// PlantUML skinparam preamble shared by all activity diagrams.
function header(figName) {
  return `@startuml ${figName}

skinparam backgroundColor #FFFFFF
skinparam shadowing false
skinparam defaultFontSize 11
skinparam defaultFontName "Times New Roman"
skinparam nodesep 8
skinparam ranksep 10
skinparam padding 2
skinparam roundCorner 4
skinparam ActivityFontSize 11
skinparam ActivityDiamondFontSize 11
skinparam ActivityArrowFontSize 10
skinparam SwimlaneTitleFontSize 12
skinparam NoteFontSize 10
skinparam minClassWidth 0
skinparam activity {
  BackgroundColor #FFFFFF
  BorderColor #000000
  DiamondBackgroundColor #FFFFFF
  DiamondBorderColor #000000
  ArrowColor #000000
}
`;
}

// Ganti kutip lengkung / dash panjang / tanda bahaya di PlantUML.
function escape(text) {
  return text
    .replaceAll(/[""]/g, '"')
    .replaceAll(/['']/g, "'")
    .replaceAll(/[—–]/g, "-");
}

// Format multiline aktivitas dengan wrap ~28 char/line supaya diagram compact.
function wrap(text, maxLen = 28) {
  const words = text.split(/\s+/);
  const lines = [];
  let cur = "";
  for (const w of words) {
    if (!cur) {
      cur = w;
    } else if ((cur + " " + w).length > maxLen) {
      lines.push(cur);
      cur = w;
    } else {
      cur += " " + w;
    }
  }
  if (cur) lines.push(cur);
  return lines.join("\\n");
}

// Cari indeks split point terbaik untuk menyisipkan decision node "Valid?".
// Prefer step "sistem" pertama yang teksnya diawali kata verifikasi.
function findValidationSplit(normal) {
  const verbs = /^(Memvalidasi|Memeriksa|Mencari|Menerima)/i;
  for (let i = 0; i < normal.length; i++) {
    if (normal[i].side === "sistem" && verbs.test(normal[i].text)) return i;
  }
  // Fallback: setelah step "sistem" pertama.
  for (let i = 0; i < normal.length; i++) {
    if (normal[i].side === "sistem") return i;
  }
  // Kalau tidak ada sistem sama sekali, sisipkan di tengah.
  return Math.floor(normal.length / 2);
}

function buildActivity(uc) {
  const parts = [];
  parts.push(header(uc.figName));

  const steps = uc.normal;
  const hasAlt = uc.alt && uc.alt.length > 0;
  const splitIdx = hasAlt ? findValidationSplit(steps) : -1;

  parts.push("|#FAFAFA|User|");
  parts.push("start");

  let currentLane = "aktor";

  function switchLane(target) {
    if (currentLane === target) return;
    if (target === "aktor") parts.push("|#FAFAFA|User|");
    else parts.push("|#F0F8FF|Sistem|");
    currentLane = target;
  }

  function emitStep(step) {
    switchLane(step.side);
    parts.push(`:${wrap(escape(step.text))};`);
  }

  // Emit steps up to and including split point.
  const upTo = hasAlt ? splitIdx + 1 : steps.length;
  for (let i = 0; i < upTo; i++) emitStep(steps[i]);

  // Inject validation decision + alt short list.
  if (hasAlt) {
    // Compose a short note bullet list of alternatives.
    const noteLines = uc.alt.map((a) => `- ${escape(a.text)}`).join("\n  ");
    parts.push("note right");
    parts.push(`  Alternatif kegagalan:\n  ${noteLines}`);
    parts.push("end note");
    parts.push("");
    parts.push("if (Valid?) then (tidak)");
    parts.push("  :Mengirim pesan\\nkesalahan yang sesuai;");
    parts.push("  |#FAFAFA|User|");
    parts.push("  :Melihat pesan kesalahan;");
    parts.push("  detach");
    parts.push("else (ya)");
    parts.push("endif");
    parts.push("");
    currentLane = "sistem"; // after endif we're back in Sistem lane
    switchLane("sistem");

    // Emit remaining steps after split.
    for (let i = splitIdx + 1; i < steps.length; i++) emitStep(steps[i]);
  }

  // Ensure final User step + stop if last emitted was Sistem.
  if (currentLane !== "aktor") {
    parts.push("|#FAFAFA|User|");
  }
  parts.push("stop");
  parts.push("");
  parts.push("@enduml");
  return parts.join("\n");
}

// Main
let count = 0;
for (const uc of useCases) {
  const num = String(count + 1).padStart(2, "0");
  const figName = `fig_4_3_3_${num}_${uc.slug}`;
  uc.figName = figName;
  const puml = buildActivity(uc);
  const path = resolve(OUT_DIR, `4.3.3.${num}_${uc.slug}.puml`);
  writeFileSync(path, puml);
  count++;
  console.log(`✓ ${path}`);
}
console.log(`\nGenerated ${count} activity diagram .puml files.`);
