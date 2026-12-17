# boost-x-daily-20261216

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261216-2000.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261216-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261216-2000/0xidan/boost-x-daily-20261216/rank.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261216-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261216-2000/0xidan/boost-x-daily-20261216/reward.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261216-2000)

My entry for the make.fun Boost X daily bounty
[`boost-x-daily-20261216-2000`](https://make.fun/bounty/boost-x-daily-20261216-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261216-2000)
($100 pool, 50 places, closes 18 Dec 2026 03:00 WIB).

## The entry

Three live quote posts from my X account
[@zhikayru](https://x.com/zhikayru), each quoting a make.fun post and
carrying its play code:

1. https://x.com/zhikayru/status/2133614089037664591 — code `cattail-vinyl-library`
2. https://x.com/zhikayru/status/2132889517157990563 — code `glacier-koala-snowman`
3. https://x.com/zhikayru/status/2132889881236115714 — code `sparkler-gadget-bridge`

The same three URLs are listed in [`POSTS.json`](./POSTS.json), which is
the file the bounty reads. A fourth code from this round,
`buoy-strudel-cliff`, was not used.

## Scoring

Boost entries are scored on the engagement the quote posts earn, so
the posts stay public and untouched for the whole scoring window —
no deleting, no editing, no locking the account. If a post stops
being publicly visible, it cannot earn anything.

## The guard script

`main.ts` is a small local sanity check, nothing fancy. It reads
`POSTS.json`, validates it (1–4 posts, real `x.com`/`twitter.com`
status URLs, no duplicate ids, a single handle, not the official
`@makefunai` account, ids above a sanity floor), and only then copies
the file byte-for-byte to the output directory. On any fault it prints
every problem it found, exits non-zero, and copies nothing. No network
calls, no dependencies — Node 22+ standard library only.

Run it with:

```sh
node main.ts
```

It reads `POSTS.json` from `MAKEFUN_BOT_DIR` (default: current
directory) and writes the validated copy to `MAKEFUN_OUTPUT_DIR`
(default: `/output`):

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=./out node main.ts
```

## Join make.fun

Want in on the next round? Sign up with my referral link:
https://make.fun/r/mea40xpg

## License

MIT — see [LICENSE](./LICENSE).
