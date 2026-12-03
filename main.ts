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

// The entry: exactly one emoji, U+1FAA6 HEADSTONE (🪦).
const ENTRY = "\u{1FAA6}";

// Runtime guard: ENTRY must be exactly one code point and exactly one
// extended grapheme cluster, and must satisfy the gate of 1–280
// characters (not whitespace-only). Any future edit that breaks the
// "exactly one emoji" contract fails loudly here instead of writing
// a bad entry.
const codePoints = [...ENTRY];
if (codePoints.length !== 1) {
  throw new Error(
    `ENTRY must be exactly one code point, got ${codePoints.length}`,
  );
}
// Pin the exact emoji: the chosen entry is U+1FAA6 HEADSTONE, nothing else.
if (codePoints[0].codePointAt(0) !== 0x1faa6) {
  throw new Error("ENTRY must be U+1FAA6 HEADSTONE");
}
const graphemes = [
  ...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(ENTRY),
];
if (graphemes.length !== 1) {
  throw new Error(
    `ENTRY must be exactly one extended grapheme cluster, got ${graphemes.length}`,
  );
}
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error("ENTRY fails the 1–280 character gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
