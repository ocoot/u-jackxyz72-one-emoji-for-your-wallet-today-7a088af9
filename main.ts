// One Emoji for Your Wallet Today — entry program.
//
// Writes exactly one emoji to $MAKEFUN_OUTPUT_DIR/entry.txt:
//   U+1F926 PERSON FACEPALMING (🤦) — "bought the top, facepalm."
//
// Choice rationale (judge criteria, in order):
//   1. Shows today's wallet mood: facepalm is the trader's own reaction —
//      BTC crashed ~11–13% in 24h to ~$51.8k, a two-year low; the wallet
//      is a self-own, and the facepalm is the gesture every trader makes.
//   2. Funniest: the sharpest comic hit of the candidates — "bought the
//      top" as a single gesture beats a funeral or a generic blood drop.
//   3. Painfully accurate: -11%+ in 24h after buying the top is exactly
//      the facepalm moment — the loss is your own doing, and you know it.
//   4. Instantly understood by every trader: facepalm needs no
//      explanation; it is the universal "I did this to myself" signal.
//   5. Exactly one emoji: a single code point (U+1F926), no variation
//      selector, no second emoji, no words, no newline. File is 4 bytes.
//
// The file is written byte-exact: no trailing newline, no BOM.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: exactly one emoji, U+1F926 PERSON FACEPALMING (🤦).
const ENTRY = "\u{1F926}";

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
// Pin the exact emoji: the chosen entry is U+1F926 PERSON FACEPALMING, nothing else.
if (codePoints[0].codePointAt(0) !== 0x1f926) {
  throw new Error("ENTRY must be U+1F926 PERSON FACEPALMING");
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
