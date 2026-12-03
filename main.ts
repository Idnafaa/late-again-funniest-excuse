// Late Again: Funniest One-Line Excuse
//
// Entry for the make.fun bounty of the same name. The program writes one
// single line — an excuse for being late to work — to entry.txt in the
// output directory, where the contest's sealed gate checks it is UTF-8
// text of 1 to 159 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The excuse, picked from the eight candidates in CANDIDATES.md against
// the published judge brief. The brief rewards a line that reads like a
// real excuse said to a boss with a straight face, on a premise the rest
// of the field will not use — so no alarm, traffic or dog. The line is
// built in two beats: the mundane mishap a boss has half-heard before
// ("my GPS routed me into a car wash"), then the deadpan escalation that
// earns the laugh inside the line itself ("legally, once the foam starts
// you have to commit to the full deluxe cycle") — the lateness becomes a
// legal obligation, not carelessness.
const LINE = [
  "Sorry I'm late — my GPS routed me into a car wash",
  "and, legally, once the foam starts you have to commit to the full deluxe cycle.",
].join(" ");

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE + "\n", "utf8");
}

main();
