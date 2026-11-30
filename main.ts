import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I did not miss the deadline. I rescheduled it 47 times in my own calendar, and all 47 show as completed. Your calendar is the outlier.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// One line, no trailing newline: the grader compares entry.txt byte-for-byte.
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
