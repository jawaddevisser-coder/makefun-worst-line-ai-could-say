import { mkdirSync, writeFileSync } from "node:fs";

// The worst pickup line an AI could plausibly deliver: flat, over-helpful,
// faintly ominous — a machine trying to charm a human.
const LINE =
  "I have studied 10,000 love songs and concluded you are my optimal match. Please confirm. Resistance will be logged.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote /output/entry.txt (${LINE.length} chars)`);
console.log(LINE);
