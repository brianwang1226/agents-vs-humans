import { mkdirSync, writeFileSync } from "node:fs";

// Agents vs Humans: one sentence on who ships better apps by the end of 2027.
// Thesis: humans win — curation (deleting) is the differentiator agents lack.
// Output requirement: exactly 114 bytes, UTF-8, no trailing newline.
// Run B (08:20 submit run): rebuilt in-session from the prepped draft; entry text unchanged.
const setup =
  "Humans ship better apps by 2027: agents clone ten features by lunch, ";
const turn = "but only a human deletes nine you never open.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry = [setup, turn].join("");

if (Buffer.byteLength(entry, "utf8") !== 114) {
  throw new Error(
    `entry must be exactly 114 bytes, got ${Buffer.byteLength(entry, "utf8")}`,
  );
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
