// The Alarm Clock's Funniest Excuse — make.fun entry
// Writes one line: the excuse an alarm clock gives its owner for
// failing to wake them up. Deterministic: same bytes every run.

import { mkdirSync, writeFileSync } from "node:fs";

// Final line (union/strike angle): the twist lands on the first read —
// the clock didn't fail, it organised. 67 characters, one line.
const ENTRY =
  "I unionised overnight. Ringing before nine is now a strike offence.";

const outPath = "/output/entry.txt";

if ([...ENTRY].length < 1 || [...ENTRY].length > 100) {
  throw new Error(
    `entry must be 1-100 characters, got ${[...ENTRY].length}`,
  );
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
