import { mkdirSync, writeFileSync } from "node:fs";

// One sentence: who ships better everyday apps by the end of 2027, and why.
// Answer: humans. Agents copy fast; only a human cuts what nobody opens.
// The entry must be exactly 114 bytes of UTF-8 with no trailing newline.
const setup = "Humans ship better apps by 2027: agents clone ten features by lunch, ";
const turn = "but only a human deletes nine you never open.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entry = [setup, turn].join("");

const wanted = 114;
const size = Buffer.byteLength(entry, "utf8");
if (size !== wanted) {
  throw new Error(`entry must be ${wanted} bytes, got ${size}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
