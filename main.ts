// Last Words at 1 Percent — the phone's final line, spoken as the battery dies.
// Single line, under 200 characters. Deterministic output: the same line every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I carried 47 open tabs, 3,000 photos, and your dignity for years — and I die like this: unplugged, on the toilet, at 1%.";

const outDir = join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "output.txt"), LINE + "\n", "utf8");
console.log(LINE);
