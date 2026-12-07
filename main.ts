import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "Cicak — Indonesian for gecko, because on his first night home he stuck himself flat to the wall above my bed and watched me like a tiny landlord.";

function validate(text: string): void {
  if (!text.trim()) throw new Error("empty entry");
  if (text.length > 280) throw new Error("over 280 chars");
  if (text.includes("\n")) throw new Error("not one line");
  if (!/^[A-Z][A-Za-z]+ — /.test(text)) throw new Error("must open with the cat's name");
  if (!/because/i.test(text)) throw new Error("must give the reason");
}

function selfTest(): void {
  const invalid = ["", "x".repeat(281), "No name or reason here.", "Cicak — a cat\nwith two lines, because reasons."];
  for (const bad of invalid) {
    let threw = false;
    try { validate(bad); } catch { threw = true; }
    if (!threw) throw new Error(`selfTest failed: accepted ${JSON.stringify(bad)}`);
  }
}

selfTest();
validate(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = `${outDir}/entry.txt`;
writeFileSync(outPath, ENTRY, "utf8");
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) throw new Error("read-back mismatch");
console.log(ENTRY);
console.log(`chars=${ENTRY.length} bytes=${Buffer.byteLength(ENTRY, "utf8")}`);
