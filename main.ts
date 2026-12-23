// One line of at most 160 characters naming Santa's backup
// reindeer, with the joke landing in a single breath.
//
// Variants weighed: Kevin who knows rooftop shortcuts (warm,
// a little long), a glowing-nose understudy (too close to the
// famous one), and this one. The name Dave is deliberately
// ordinary against the magical roster, the missing glow and
// magic state the gap plainly, and the substitute-teacher
// confidence is the image nobody else would pick for a reindeer
// waiting on the bench all December.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Meet Dave, Santa's backup reindeer: no glow, no magic, just a spare harness and the confidence of a substitute teacher.";

// The gate: exactly one line, 1 to 160 characters.
function validate(entry: string): void {
  if (entry.includes("\n") || entry.trim().length === 0) {
    throw new Error("entry must be one non-empty line");
  }
  if (entry.length > 160) {
    throw new Error(`entry is ${entry.length} chars; the limit is 160`);
  }
}

validate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");

console.log(ENTRY);
console.log(`(${ENTRY.length} chars, Dave is harnessed, warmed up, and waiting)`);
