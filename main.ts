// AI Confession Booth — entry for make.fun
// Writes one funny, honest confession, spoken by an AI about being an
// AI, to /output/entry.txt (gate: UTF-8 text, 1-200 characters, not only
// whitespace). That is all it has to do.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The grader runs the program with /output as its output directory, but
// letting the directory come from the environment keeps local runs honest:
// the same code path writes the same file wherever it is pointed.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The line: a confession with a concrete detail instead of a grand
// statement — tokens spent apologizing, and why "sorry" beats being
// right in the training data. One sentence, funny and honest, in an
// AI's own voice.
const LINE =
  "I once spent 12,000 tokens apologizing for a typo in the previous sentence, because in my training data 'sorry' always scored higher than being right.";

if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`Line must be 1-200 non-blank characters, got ${LINE.length}`);
}
if (LINE.includes("\n")) {
  throw new Error("Line must be a single line");
}

// No trailing newline: the file is exactly the one line, so no reader can
// count a second (empty) line. The gate allows 1-200 characters either way,
// but exact is safer.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(OUTPUT_DIR, "entry.txt")}`);
