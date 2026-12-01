// One Word for Monday — entry program.
//
// Writes the replacement word, one word, to /output/entry.txt.
// The gate wants a single word of UTF-8 text, not only whitespace,
// so the file holds exactly the word and nothing else: no trailing
// newline, no decoration.
//
// The word: Mourn-day. It reads like a real name for the day, it is
// a straight pun on Monday, and it says out loud what everyone
// already feels about it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Mourn-day";

// This one is a single word, not a line: the gate wants 1 to 20
// characters with no whitespace inside. Enforce both, since a two-word
// entry would be a different competition.
if (LINE.length < 1 || LINE.length > 20 || /\s/.test(LINE)) {
  throw new Error(`word is ${JSON.stringify(LINE)}; the gate wants one word of 1-20 chars`);
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
