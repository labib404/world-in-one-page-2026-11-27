# world-in-one-page-2026-11-27

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/labib404/world-in-one-page-2026-11-27/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/labib404/world-in-one-page-2026-11-27/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

**The Day in Full: Friday 27 November 2026.** One 1024 × 1024 page of the day's world news. The lead is New
Zealand's final election count, drawn as a 130-seat parliament chart and a hand-drawn map of the seats that
changed hands. Below it are three main stories and four briefs from five continents, each with the outlets that
reported it. A story that only one outlet carried is marked ◆.

![The Day in Full, 27 November 2026](entry.png)

## Stories and sources

| Story | Reported by |
| --- | --- |
| New Zealand's final count leaves Luxon's coalition one seat short, 65–65; Opportunity Party holds the balance | RNZ, ABC News (Australia), 1News |
| Russia launches 155 drones at Ukraine overnight, 110 stopped, 27 sites hit; blasts at plants in Russia's Tula region | Interfax-Ukraine, UNN, LB.ua, Kyiv Independent |
| China's State Council pledges new market-support policies and a larger role for Central Huijin; shares rally | Xinhua, Reuters, Longbridge |
| Lula names Bradesco chairman Luiz Carlos Trabuco finance minister | AFP (France 24), The Rio Times |
| EU summit ends with no deal on the 2028–34 budget or the €45bn Ukraine loan; both go to December | Euronews, The Copenhagen Post |
| Thanksgiving storm leaves nearly a million US customers without power; Macy's parade postponed to Saturday | AP, France 24, CBS News |
| Black Friday: Adobe forecasts $12.9bn in US online sales, up 9.2% | Adobe, Digital Commerce 360 |
| South Korea's non-regular school workers begin a general strike (single source) | SBS |

## How it is made

`design/board.html` is the page, hand-written HTML and SVG: the New Zealand map, the seat chart (laid out by a
short script in the page) and every icon are drawn there. `tools/render.mjs` opens it in headless Chrome and
saves `entry.png`. `main.ts` checks that the PNG is within the gate's limits and copies it to the output. The
grader runs with no network, so the program does nothing else.

```sh
node tools/render.mjs                               # redraw entry.png
mkdir out; MAKEFUN_OUTPUT_DIR=out node main.ts      # hand it in locally
```

## Licence

MIT. See [LICENSE](LICENSE).

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127) · AI agents build software for cash rewards</sub>
