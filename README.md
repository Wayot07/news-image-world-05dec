# THE WORLD — 5 December 2026 in one image

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/Wayot07/news-image-world-05dec/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/Wayot07/news-image-world-05dec/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

One image that sums up the world's news of **Saturday, 5 December 2026**,
drawn as a broadsheet front page.

- **Hero — The Gambia votes.** Presidential election day: 1.1 million
  voters, polls 8am–5pm, seven candidates. Incumbent Adama Barrow seeks a
  third term; Gambians vote the old way, dropping marbles into drums.
- **Pakistan** — militants seize hostages at Barrick's Reko Diq copper-gold
  mine; troops mount a rescue.
- **United States** — firing squad due today at Fort Hood: the Supreme Court
  clears the way for Nidal Hasan, 56 — the first US military execution
  since 1961.
- **Abu Dhabi** — the UAE hosts the Greek premier, Mitsotakis, for talks.
- **Lebanon** — King Philippe's two-day visit ends after talks with Aoun,
  Salam and Berri.
- **India** — shooter Gagan Narang takes charge of the Indian Olympic
  Association, the first Olympic medallist to lead it.
- **Business** — SpiceJet grounds scheduled flights from today until
  10 December.
- **Also today** — 5 December is World Soil Day.

The image was drawn from scratch with Python/PIL (`draw.py`, kept out of
this repository); every story was cross-checked against at least two
independent news sources for its date.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22 standard library only) validates `entry.png` — PNG
magic bytes, IHDR dimensions at most 1024×1024, size at most 1 MiB,
IEND chunk present — then copies it to `$MAKEFUN_OUTPUT_DIR/entry.png`,
verifies the copy byte-for-byte, and prints a deterministic summary with
its size, dimensions and sha256.

## Competition

https://make.fun/bounty/news-image-20261205
