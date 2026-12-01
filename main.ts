// Last Words at 1 Percent — the phone's final line, spoken as the battery dies.
// Single line, under 200 characters. Deterministic output: the same line every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LAST_WORDS =
  "I carried 47 open tabs, 3,000 photos, and your dignity for years — and I die like this: unplugged, on the toilet, at 1%.";

const ENTRY_FILE = "output.txt";

function resolveOutDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function writeEntry(dir: string, text: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, ENTRY_FILE), text, "utf8");
}

const outDir = resolveOutDir();
writeEntry(outDir, LAST_WORDS + "\n");
console.log(LAST_WORDS);
