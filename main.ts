// Your Houseplant's One-Line Review of You — Fernando's performance review.
// The plant's own voice, first person: a fern reviews its caretaker.
// One line, 141 characters: concrete detail (watered once a fortnight),
// the human's self-delusion ("self-care"), and the plant's resignation letter.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Fernando's review: shows up for water once a fortnight, calls it self-care, then acts surprised when I drop a leaf like a resignation letter.";

// Gate: the entry must be 1-199 characters of non-whitespace UTF-8 text.
// Count code points, not UTF-16 units, so the guard matches the gate.
const chars = Array.from(LINE);
if (chars.length < 1 || chars.length > 199 || LINE.trim().length === 0) {
  throw new Error(`entry length ${chars.length} is outside the 1-199 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
