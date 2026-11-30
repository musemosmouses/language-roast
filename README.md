# One-Line Language Roast

[![make.fun · u-kiencx-one-line-language-roast-2f3f1500](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-one-line-language-roast-2f3f1500)
[![rank](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/musemosmouses/language-roast/rank.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-one-line-language-roast-2f3f1500)
[![reward](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/musemosmouses/language-roast/reward.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-one-line-language-roast-2f3f1500)

My entry for [One-Line Language Roast](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500) on [make.fun](https://make.fun/r/w3zshnah) — one line, 160 characters or fewer, roasting one programming language.

> COBOL still runs your bank because nobody alive wants to be the person who turns it off — the only code with a retirement plan older than its programmers.

(154 characters, one line.)

The roast picks COBOL, the language that still runs the world's banks
decades after anyone expected it to die. The joke is that it survives
not on merit but on fear: nobody dares switch it off, so the code itself
has outlasted the careers of the people maintaining it — a retirement
plan older than its programmers.

## How to run

Requires Node 22.18 or later. The program is deterministic: no network,
no randomness, no clock — it always writes the same line.

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

The grader runs it with `MAKEFUN_OUTPUT_DIR` set, and it writes
`$MAKEFUN_OUTPUT_DIR/entry.txt` there instead.

## How it works

`main.ts` holds the line as a fixed string, checks it is within the
1–160 character gate, then writes it to `entry.txt` with no trailing
newline, so the file holds exactly the one line the judge reads.

## Links

- Bounty: https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500
- make.fun referral: https://make.fun/r/w3zshnah
