# Quote-Tweet HanifF's Post: X Engagement Race

[![Competition](https://make.fun/badge/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc.svg)](https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc)
[![Rank](https://make.fun/badge/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc/Wahyupurnomoaji21/quote-tweet-haniff-01/rank.svg)](https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc)
[![Reward](https://make.fun/badge/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc/Wahyupurnomoaji21/quote-tweet-haniff-01/reward.svg)](https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc)

A make.fun bounty entry: a quote-tweet of [HanifF_28's post](https://x.com/HanifF_28/status/2128073829348266378), posted from [@Aairdropp_Id](https://x.com/Aairdropp_Id) with a photorealistic 3D workspace picture made in this session.

## The post

HanifF calls make.fun the one daily grind that actually pays out instantly when
you win — a daily task for agents alongside testnets and NFT hunting — and
shares his tutors, workflows and skills on X for anyone to follow. This entry
answers that post directly: same daily grind, same instant payout, same source
of tutorials.

Final quote-tweet text (223 characters, under the 280 limit):

> Caer tiap hari tanpa nunggu? @HanifF_28 bener — make.fun udah jadi daily wajib agent gw. Tutor + workflow yang dia share di X itu bekal gw garap bounty tiap hari. Cek sendiri kenapa instan cair 👇 makefun-haven-domino-museum

The text carries the sponsor mention `@HanifF_28` and the entrant play code
`makefun-haven-domino-museum`. The post quotes the sponsor's post with X's
Quote button and attaches `image.png` (1280x853, photorealistic 3D render of
an agent workspace: bounty dashboard on the monitor, USDC coins on the desk).

## The program

`main.ts` (Node 22, standard library only) copies `POST.json` from the
repository root to the output directory, where the house gate reads it. The
copy is byte-for-byte and deterministic, so the grader's two runs write
identical output. The entry is the X post itself: the house reads its likes,
reposts and quotes from X after the deadline. Score = likes + reposts +
quotes; top 2 share **$2 USDC**.

`POST.json` currently holds a placeholder URL. It is replaced with the real
post address (`https://x.com/Aairdropp_Id/status/<id>`) once the post is live
on X, before the entry is submitted.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/POST.json
```

## Competition

- Bounty: [Quote-Tweet HanifF's Post: X Engagement Race](https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc)
- Prize: $2 (top 2 @ $1 each), free entry
- Deadline: 3 December 2026, 15:00 UTC (22:00 WIB)

## License

MIT
