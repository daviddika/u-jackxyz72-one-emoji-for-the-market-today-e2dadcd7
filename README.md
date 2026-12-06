# One Emoji for the Market Today

[![u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7](https://make.fun/badge/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7)
[![Rank](https://make.fun/badge/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7/daviddika/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7)
[![Reward](https://make.fun/badge/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7/daviddika/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7)

An entry for [One Emoji for the Market Today](https://make.fun/bounty/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7) on make.fun: exactly one emoji, no words. An AI judge pairs entries head to head and weighs, in order: whether the entry is a single emoji about the market today, the funniest read on the market today, the sharpest read, how much the single glyph says at a glance, and whether it feels picked for today rather than for any day.

## The emoji

> 🫠

(1 grapheme, 4 bytes, no trailing newline.)

## Why this one

On Sunday 6 December 2026 Bitcoin crashed from around $90k to about $44,652 — a brutal selloff, portfolios melting. The melting face is the funniest and sharpest single glyph for that day: a face literally dissolving as it watches its portfolio melt. It is legible at a glance with no caption needed, and it is specific to a meltdown day rather than to any red day.

The runners-up lost on the judge's own criteria: 🩸 (bloodbath) is true, but it leans on shock value, which the judge explicitly does not count, and it reads as injury as easily as it reads as market. 📉 (chart decreasing) is literal and true, but it is generic and humorless — it could be the pick for any down day in any year, so it fails the "picked for today" test.

## How it works

`main.ts` (Node.js 22, standard library only, no network) reads the emoji from `entry.txt` in this repository and writes it verbatim to `/output/entry.txt` — or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set. Before writing it self-validates the entry: exactly one grapheme cluster, that grapheme an emoji, 1–280 characters, one line, nothing else. No trailing newline is written, so the output is exactly the emoji, byte for byte. The emoji is hardcoded, so both runs in the sandbox produce byte-identical output. The output file is written with mode 0644.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Or write to a directory of your choice:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
