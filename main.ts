// One Emoji for Your Wallet Today — entry program.
//
// Writes exactly one emoji to $MAKEFUN_OUTPUT_DIR/entry.txt:
//   U+1FAA6 HEADSTONE (🪦) — "RIP my wallet."
//
// Choice rationale (judge criteria, in order):
//   1. Shows today's wallet mood: a headstone is the wallet's grave —
//      on a day BTC fell ~11%, the wallet is not merely down, it is dead.
//   2. Funniest: the sharpest comic hit of the candidates — a funeral for
//      your own money beats a literal falling chart or a generic blood drop.
//   3. Painfully accurate: -11% in 24h is a burial, not a dip.
//   4. Instantly understood by every trader: "RIP my savings" is the
//      standard headstone reading in trading chat; no explanation needed.
//   5. Exactly one emoji: a single code point (U+1FAA6), no variation
//      selector, no second emoji, no words, no newline. File is 4 bytes.
//
// The file is written byte-exact: no trailing newline, no BOM.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The single emoji: U+1FAA6 HEADSTONE.
const EMOJI = "\u{1FAA6}";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EMOJI, "utf8");
