// The One-Line Laugh-Off — make.fun entry.
// The laugh comes from the reversal: going on holiday should kill
// the plants, but neglect turns out to be exactly what they wanted —
// tough love with a passport, and they thrive out of spite.
// Revised: 134 chars, inside the 200-char gate; the passport line
// carries the laugh, and spite does the rest of the work.
// Writes one original funny line to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `I told my plants I was going on holiday and now they're thriving out of spite — turns out neglect was just tough love with a passport.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, inside the competition's character gate.
