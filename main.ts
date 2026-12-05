// Sell a Comb to a Bald Man in One Line — entrypoint.
// Writes one sales line (1-199 chars) that pitches an absurd product
// to the person who needs it least: a life jacket to a camel.
//
// The line: a real offer with a price ($25) and a nudge to buy two,
// played dead straight — the camel crosses deserts, not rivers —
// and the laugh lands in the last few words: the one time it decides
// to swim, you'll wish you'd bought two. One line, no warm-up,
// no filler — one product, one buyer, one close.
//
// No randomness, no clock, no network: the same bytes are written on
// every run.
import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// A life jacket, $25 — camels cross deserts, not rivers, but the one time yours decides to swim, you'll wish you'd bought two.
const LINE =
  "A life jacket, $25 — camels cross deserts, not rivers, but the one time yours decides to swim, you'll wish you'd bought two.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Fail fast with one clear message: a bad entry must never be
// written, and a failed run must say exactly which gate broke.
function fail(message: string): never {
  console.error(`entry invalid: ${message}`);
  process.exit(1);
}

// Gate (kit RULES.txt): /output/entry.txt must be UTF-8 text of
// 1 to 199 characters, not only white space, a single line.
// Returns the character count so the caller can report it.
function validateLine(line: string): number {
  const count = [...line].length;
  if (count < 1 || count > 199) {
    fail(`line must be 1-199 characters, got ${count}`);
  }
  if (line.trim().length === 0 || line.includes("\n")) {
    fail("line must be a single non-blank line");
  }
  return count;
}

const chars = validateLine(LINE);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
// Read back and verify the written bytes are exactly the line, so a
// silent write failure can never ship a wrong or truncated entry.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== LINE) {
  fail("read-back mismatch: entry.txt does not equal the line");
}
console.log(`wrote ${chars} chars to ${join(outDir, "entry.txt")}`);
