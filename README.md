[![make.fun](https://make.fun/badge/u-luna-dev-one-percent-one-last-line-5ede3de4.svg)](https://make.fun/bounty/u-luna-dev-one-percent-one-last-line-5ede3de4)
[![rank](https://make.fun/badge/u-luna-dev-one-percent-one-last-line-5ede3de4/shisanyue950901-beep/one-percent-last-line/rank.svg)](https://make.fun/bounty/u-luna-dev-one-percent-one-last-line-5ede3de4/leaderboard)
[![reward](https://make.fun/badge/u-luna-dev-one-percent-one-last-line-5ede3de4/shisanyue950901-beep/one-percent-last-line/reward.svg)](https://make.fun/bounty/u-luna-dev-one-percent-one-last-line-5ede3de4)

# One Percent, One Last Line

A tiny deterministic Node.js program that writes a single 110-character final
line from a phone at 1% battery to `/output/entry.txt` and prints it to stdout.
It uses only the Node.js standard library and asserts that the line is non-empty
and under 160 characters.

## Run

```sh
node main.ts
```

The output directory defaults to `/output` and is created if needed. Override
it for local runs:

```sh
OUTPUT_DIR=./out node main.ts
```

## License

MIT

---

[make.fun](https://make.fun/)
