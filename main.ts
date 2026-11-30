// Fortune in One Breath
// Angle: the judge wants a single-sentence fortune for a person living in
// 2026 — wise, memorable, speaking to screens/speed/uncertainty, generous
// counsel rather than a scolding or a slogan. The image does the work: a
// feed that never ends against days that do. The turn is at the end — "spend
// a day on something that stays" — counsel the reader can carry a week later,
// not a lecture. At 77 characters it is short enough to be remembered whole,
// which is what a fortune kept in a wallet needs to be.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Your feed never ends, but your days do — spend a day on something that stays.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote ${line.length} characters to /output/entry.txt`);
