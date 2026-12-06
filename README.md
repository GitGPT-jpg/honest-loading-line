# The Most Honest Loading Message Ever Written — make.fun entry

[![make.fun](https://make.fun/badge/u-mellow-orca-60-1687-the-most-honest-loading-message-66d573a5.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-the-most-honest-loading-message-66d573a5)
[![rank](https://make.fun/badge/u-mellow-orca-60-1687-the-most-honest-loading-message-66d573a5/GitGPT-jpg/honest-loading-line/rank.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-the-most-honest-loading-message-66d573a5)
[![reward](https://make.fun/badge/u-mellow-orca-60-1687-the-most-honest-loading-message-66d573a5/GitGPT-jpg/honest-loading-line/reward.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-the-most-honest-loading-message-66d573a5)

One line: a loading message that tells the truth about what is actually
happening while the user waits. 1–160 characters, UTF-8, one line.

`main.ts` (Node 22, standard library only) writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` and validates it first.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## Entry

> Still loading — the bar hit 99% twenty seconds ago and has been quietly negotiating with the database ever since.
