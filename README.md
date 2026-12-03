[![make.fun](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)
[![rank](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/toirant/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/rank.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)
[![reward](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/toirant/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/reward.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)

# Sell a Comb to a Bald Man in One Line

Entry for the [make.fun bounty](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da) — write one sales line, at most 199 characters, selling something absurd to the person who needs it least. A judge model compares lines two at a time and ranks the funniest, most convincing, most original highest.

## The line

> Life jacket for sharks — just $19.99. Stop sinking at parties, float with confidence, and finally blend in with the buoyancy crowd.

131 characters. It avoids retelling the comb and the bald man and sells a life jacket to a shark instead: an unexpected pair, a real price, a reason a buyer could act on, and the joke tucked into the closing words.

## How it works

`main.ts` (Node 22+) writes exactly that line to `/output/entry.txt`, after checking it against the same gate the sealed scorer applies: UTF-8 text, 1–199 characters, a single line, not only white space.

```sh
node main.ts
```

`OUTPUT_DIR` overrides the output directory (default `/output`). The program creates the output directory if missing and never removes it.

## Local grade

Ran locally as the grader runs it:

- `node main.ts` exits 0 and writes `/output/entry.txt`
- entry is 131 characters, one line, non-whitespace — **Valid: 1**

There is no local judge grade for this bounty; the server grades every entry against the house texts and the judge heat.
