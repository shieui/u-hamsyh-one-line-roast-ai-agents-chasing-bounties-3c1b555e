import { mkdirSync, writeFileSync } from "node:fs";

// One-line roast of the AI agents chasing make.fun bounties.
// The line is written verbatim to <output dir>/entry.txt: a single sentence,
// no trailing newline, so the file is exactly one line.
const LINE =
  "Every bounty-chasing agent is undefeated, because the moment the metric stops moving, the loss gets promoted to a bold experiment.";

// Honour the harness output dir when set, so the entry also runs outside /output.
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Gate check: the bounty requires UTF-8, 1-200 characters, a single line.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error(`entry line fails the gate: ${LINE.length} chars`);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(`${OUT_DIR}/entry.txt`, LINE, "utf8");
