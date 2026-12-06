// SPDX-License-Identifier: MIT
// make.fun entry: The Most Honest Loading Message Ever Written
// Writes one honest loading message (1-160 chars, one line) to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Node 22, standard library only.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));

function resolveOutputDir() {
  const raw = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  return isAbsolute(raw) ? resolve(raw) : resolve(scriptDir, raw);
}

// The message: reads like a real loading line, then lands the honesty —
// the bar has been at 99% for a while and is negotiating with the database.
const LINE =
  "Still loading — the bar hit 99% twenty seconds ago and has been quietly negotiating with the database ever since.";

const MAX_CHARS = 160;

function main() {
  const line = LINE.trim();
  // Count characters as code points, matching how a UTF-8 gate counts text.
  const charCount = [...line].length;
  if (charCount === 0 || charCount > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${charCount}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line + "\n", "utf8");
  console.log(`wrote ${outPath} (${charCount} chars): ${line}`);
}

main();
