// The Alarm Clock's Funniest Excuse — make.fun entry
// Writes the clock's one-line excuse to /output/entry.txt and validates
// the competition gate before writing: UTF-8 text, a single line,
// 1 to 100 characters, not only white space. Node stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const EXCUSE =
  "I rang at 7. You hit snooze so hard I filed a workplace injury claim.";

const MAX_CHARS = 100;

function validate(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1 to ${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validate(EXCUSE);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, EXCUSE, "utf8");
  console.log(`wrote ${EXCUSE.length} chars to ${outPath}`);
}

main();
