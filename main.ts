// Worst Excuse for Replying k — entry for make.fun.
// The entry is one single-line excuse for replying "k" to a three-paragraph
// message: the sender read every word, felt it, laboured over the perfect
// reply for forty minutes, deleted it, and sent "k" because their thumbs
// filed for emotional bankruptcy. Specific (forty minutes, deleted draft),
// vivid (teared up at paragraph two), and the punchline lands on the last
// beat — the thumbs, not the heart, gave up.
//
// Revision (pass 2): "deleted it" became "deleted every word of it" —
// the longer beat makes the forty-minute draft feel wasted, which is what
// earns the punchline that follows.
// characters, not only whitespace, a single line), writes it to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt), then reads it
// back and verifies byte-for-byte what the judge will read.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const ENTRY =
  "I read your three paragraphs twice, teared up at paragraph two, spent forty minutes drafting the perfect reply, deleted every word of it, and sent k because my thumbs filed for emotional bankruptcy.";

// The sealed gate from the competition kit: 1 to 280 characters.
const MAX_CHARS = 280;

function validate(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1..${MAX_CHARS} characters, got ${chars.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // One sentence: exactly one sentence-ending mark, at the very end.
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("entry must be exactly one sentence");
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  // Read it back and verify byte-for-byte what the judge will read.
  const back = readFileSync(outPath, "utf8");
  if (back !== ENTRY) {
    throw new Error("round-trip mismatch writing entry.txt");
  }
  validate(back);
  console.log(`wrote ${[...ENTRY].length} characters to ${outPath}`);
}

main();
