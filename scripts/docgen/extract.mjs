import mammoth from "mammoth";
import { writeFileSync } from "fs";

const result = await mammoth.convertToHtml({
  path: "../../.docs/BAB_IV_Analisis_dan_Perancangan_Sistem.docx",
});
writeFileSync("extracted.html", result.value, "utf8");
console.log(`HTML length: ${result.value.length}`);
if (result.messages.length) console.log("messages:", result.messages.slice(0, 5));
