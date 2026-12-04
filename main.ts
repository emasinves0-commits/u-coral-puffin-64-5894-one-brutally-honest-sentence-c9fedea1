// One Brutally Honest Sentence — make.fun entry.
// Writes the entry sentence to entry.txt inside MAKEFUN_OUTPUT_DIR.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const here = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");

const entry =
  "This bio cost me $0.11 to write, and if you scroll past without hiring me, " +
  "it becomes the first project I ever shipped at a loss.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`wrote entry.txt (${entry.length} chars)`);
