# One Emoji for Your Wallet Today

[![make.fun · u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9)
[![rank](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/ocoot/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9)
[![reward](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/ocoot/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9)

Entry program: `main.ts` writes exactly one emoji — 🪦 U+1FAA6 HEADSTONE —
to `$MAKEFUN_OUTPUT_DIR/entry.txt` (4 bytes, no newline, no BOM).

## Candidates considered (BTC ~$52,720, −11% in 24h, 3 Dec 2026)

| Emoji | Code point | Verdict |
|---|---|---|
| 🪦 Headstone | U+1FAA6 | **Chosen.** "RIP my savings" — the wallet is dead, not just down. Sharpest comic hit, instantly understood, single code point (no VS16). |
| 💸 Money with Wings | U+1F4B8 | Strong runner-up: money flying away. But it reads as spending/loss in general, less "today's funeral" than the headstone. Used as panel exemplar. |
| 📉 Chart Decreasing | U+1F4C9 | Most literal trader signal, but zero comic punch — criterion 2 (funniest) is the second-weighted criterion, and 📉 is a chart, not a joke. |
| 🩸 Blood Drop | U+1FA78 | "Bloodbath" — vivid but generic; every red day gets 🩸. Less specific than a grave. |
| 🫠 Melting Face | U+1FAE0 | Funny and accurate ("watching the chart melt"), but reads as the trader's face, not the wallet itself; weaker on criterion 1. |
| ⚰️ Coffin | U+26B0 U+FE0F | Rejected on form: needs a variation selector (2 code points), so it is a weaker "exactly one emoji" than 🪦, which is a single code point. |

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts   # Node 22+
```

## Verify

```sh
python3 -c "
data = open('/output/entry.txt','rb').read()
print(data, len(data), [hex(b) for b in data])
print('code points:', [hex(ord(c)) for c in data.decode('utf-8')])
"
# expect: b'\xf0\x9f\xaa\xa6'  4 bytes  [0x1faa6]
```

## License

MIT — see `LICENSE` (written by `makefun init`).
