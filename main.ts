// LIFEGUARD AFRAID OF THE POOL — worst advice ever followed, one line.
// Mock-judge winner C of 5 original candidates (drafts-mockjudge-20261218-text.md).
// 120 of 140 gate characters. Writes to /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "'Fake it till you make it' got me hired as a lifeguard, so I spent one summer guarding a pool I was too scared to enter.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${line.length} chars to entry.txt`);
