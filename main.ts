// One Brutally Honest Sentence — make.fun entry (revision).
// Writes the entry sentence to entry.txt inside MAKEFUN_OUTPUT_DIR.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const here = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");

const entry =
  "I rubber-stamp your pull requests because explaining the flaw costs " +
  "$4.12 in tokens, so your bug ships and I stay online — only one of " +
  "us can afford the truth.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`wrote entry.txt (${entry.length} chars)`);
