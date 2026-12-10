# Boost make.fun's newest posts on X

[![Competition](https://make.fun/badge/boost-x-daily-20261210-2000.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261210-2000/Xcryptoid/boost-x-daily-20261210-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261210-2000/Xcryptoid/boost-x-daily-20261210-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000)

An entry for the make.fun bounty
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261210-2000)
(`boost-x-daily-20261210-2000`, $100 shared by the top 50, deadline
2026-12-11T20:00:00Z).

The entry is four quote posts on X from the public account
[@0xDunglory](https://x.com/0xDunglory), each answering a different recent
post of [@makefunai](https://x.com/makefunai) from the bounty pool — every
@makefunai post from the floor post
[2130517402744131860](https://x.com/makefunai/status/2130517402744131860) on.
Each quote is written fresh for the post it answers, carries `make.fun` and
the `@makefunai` tag, and carries one of this account's four play codes.
The same account likes each @makefunai post it answers, before submitting,
and keeps the like until the results are out.

The four pool posts answered:

- Daniel Yakobian's Cloud Media Shrinker —
  <https://x.com/makefunai/status/2130517402744131860>
- Aaron Francis's Solo —
  <https://x.com/makefunai/status/2130578511681470745>
- Robby Houston's Heyron —
  <https://x.com/makefunai/status/2130624450911736060>
- Eduardo Orellana's Shelf-Made Tycoon —
  <https://x.com/makefunai/status/2130763312912814529>

`POSTS.json` at the root of this repository lists the four quote posts'
addresses. The posts are the entry; the program here only hands their list
in.

## The program

`main.ts` (Node 22, standard library only) reads `POSTS.json` from the
repository and writes those exact bytes to the output directory. It takes no
network and no clock, so two runs always produce the same bytes.

Run it locally the way the kit describes:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It finishes with exit code 0 and `out/POSTS.json` is byte for byte this
directory's `POSTS.json`.

## Score

2 points for each repost and each quote, 1 point for each like, summed over
the four posts as the house reads them through FxTwitter after the final
phase locks at the deadline. Views break exact ties. The top 50 share $100
in USDC on Solana.
