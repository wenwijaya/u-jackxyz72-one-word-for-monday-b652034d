// One Word for Monday — writes the single replacement word "Startday" to entry.txt.
// Deterministic: no network, no clock, no randomness, no model calls.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const WORD = "Startday";
// "Startday": one word, day-name pattern like Monday/Tuesday, brisk first-day
// feel ("start" = fresh beginning), easy to say and remember, and it slides
// into any sentence where "Monday" would go ("on Startday", "Startday morning").

function main(): void {
  try {
    const outDir = process.env.MAKEFUN_OUTPUT_DIR || "output";
    mkdirSync(outDir, { recursive: true });
    const target = join(outDir, "entry.txt");
    writeFileSync(target, WORD + "\n", "utf8");
    chmodSync(target, 0o644);
  } catch (err) {
    console.error("failed to write entry:", err);
  }
}

main();
