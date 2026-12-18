// Cat's Out-of-Office: one auto-reply line, written by the cat.
// The joke is territorial, not office-generic: chair claimed, keyboard
// demoted to bed, and every "urgent" matter answered by sitting on it.
import { mkdirSync, writeFileSync } from "node:fs";

const reply =
  "I'm out of office until my human returns from vacation; their chair " +
  "is mine, their keyboard is my bed, and all urgent matters will be sat on.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, reply);
