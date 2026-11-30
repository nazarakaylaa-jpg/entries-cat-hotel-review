// SPDX-License-Identifier: MIT
// Cat Hotel Review: One Line, No Mercy
// Writes a single-line hotel review, written by a cat about its human,
// to /output/entry.txt. The gate requires 1-159 UTF-8 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const MAX_CHARS = 159;

// The review is assembled from its hotel-review parts so each beat can be
// tuned independently: praise, then the one-star deduction (the punch).
const PRAISE =
  "Five stars: heated lap, 24-hour can service, staff trained to open doors I ignore.";
const DEDUCTION =
  "One star docked — housekeeping vacuumed my sunbeam, minibar is just kibble.";

function buildReview(): string {
  const line = [PRAISE, DEDUCTION].join(" ");
  if (line.length === 0 || line.trim().length === 0) {
    throw new Error("review must not be empty");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `review is ${line.length} characters, over the ${MAX_CHARS} cap`,
    );
  }
  if (line.includes("\n")) {
    throw new Error("review must be a single line");
  }
  return line;
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, buildReview(), "utf8");
console.log(`wrote ${outPath} (${buildReview().length} chars)`);
