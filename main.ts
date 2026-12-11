// The Funniest One-Line Excuse for Being Late — the alarm-clock
// relationship, in one line. Writes it to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry I'm late — my alarm and I are in couples therapy, and today it chose silence.";

// The gate only accepts 1–120 characters of non-blank UTF-8 text, so refuse
// to write anything that would fail it instead of submitting a bad excuse.
if (excuse.length < 1 || excuse.length > 120 || excuse.trim().length === 0) {
  throw new Error(`excuse is ${excuse.length} chars; the gate needs 1–120`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse);
