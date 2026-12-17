// The Cat's One-Line Resignation — make.fun entry
// A house cat formally resigns from living with its human.
// Node 22, standard library only, ESM.

import { mkdirSync, readdirSync, rmSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The resignation letter: one line, 18 words, 125 characters.
// It names the employment terms (6 a.m. yowling, litter duty,
// feeding schedule) and treats their breach as grounds to quit.
const ENTRY =
  "Effective immediately, I resign: unpaid 6 a.m. yowling, a litter-box office, and dinner perpetually late breach our contract.";

// The grader runs this file with a read-only repo dir and passes
// MAKEFUN_OUTPUT_DIR pointing at a writable mount. Locally we fall
// back to an `output/` folder next to the working directory.
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "output";

// Make sure the output directory exists. Recursive mkdir is a no-op
// when it already does, so repeated runs stay safe.
mkdirSync(OUT_DIR, { recursive: true });

// Clear only the contents of the output directory, never the
// directory itself: the grader's mount must not be removed or
// have its permissions changed.
for (const name of readdirSync(OUT_DIR)) {
  rmSync(join(OUT_DIR, name), { recursive: true, force: true });
}

// Write the resignation as entry.txt with a trailing newline, then
// set readable permissions so the grader can always pick it up.
const outPath = join(OUT_DIR, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");
chmodSync(outPath, 0o644);

// Echo the line plus its counts so a human can sanity-check the
// limits (1-200 chars, at most 25 words) from the run log alone.
const words = ENTRY.trim().split(/\s+/).length;
console.log(ENTRY);
console.log(`chars=${ENTRY.length} words=${words}`);
console.log(`wrote ${outPath}`);
