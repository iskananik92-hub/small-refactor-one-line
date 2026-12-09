// Small Refactor, 214 Files, One Line — make.fun entry.
// Writes the one-line commit message to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "small refactor: 214 files, 0 regrets — the tests pass (the ones I ran)";

// Gate (sealed scorer): /output/entry.txt must be UTF-8 text of 1 to 140
// characters, not only whitespace — and the brief demands a single line.
function validateEntry(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry fails the 1-140 char gate: ${line.length} chars`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Confirm it survives a UTF-8 round-trip unchanged.
  if (Buffer.from(line, "utf8").toString("utf8") !== line) {
    throw new Error("entry is not clean UTF-8 text");
  }
}

validateEntry(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
