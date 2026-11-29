# THE WORLD — Saturday 28 November 2026 in one image

[![make.fun](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/phothan26/makefun-news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/phothan26/makefun-news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128)

One image that sums up the world's news of Saturday 28 November 2026, built
for [make.fun's news-image-20261128 bounty](https://make.fun/bounty/news-image-20261128)
($100 in USDC, 50 places paid).

## The six stories

1. **Victoria, Australia — Conservatives end 12 years of Labor in a landslide.**
   The Liberal–National Coalition wins a majority in the state election.
   Jess Wilson, 36, becomes the state's first woman elected premier — and its
   youngest leader since federation. Labor falls from 54 seats to a handful.
2. **Taipei, Taiwan — Taiwan votes as China sends warplanes.** Local elections
   across 22 cities and counties, plus a referendum on scrapping the
   nuclear-free energy policy, while China sends 33 warplanes and eight
   warships around the island.
3. **Riyadh, Saudi Arabia — Houthi cruise missile shot down over Riyadh.**
   Saudi air defences intercept a cruise missile aimed at the capital
   overnight, and a ballistic missile fired toward Al-Shuqaiq. The Houthis
   claim strikes on Riyadh airport and energy sites.
4. **Bologna, Italy — Alcaraz sends Spain into the Davis Cup final.** Carlos
   Alcaraz beats Arthur Fery 6–1, 6–1 as Spain sweep Britain 2–0. Spain meet
   defending champions Italy in Sunday's final.
5. **El Hierro, Canary Islands — 14 dead on a migrant boat.** Fourteen
   migrants are confirmed dead after a boat carrying about 100 people is
   rescued 72 km south of El Hierro; 84 more land at La Restinga.
6. **Mexico City, Mexico — Barred UN rapporteur lands in Mexico.** Francesca
   Albanese, the UN special rapporteur on the Palestinian territories,
   arrives in Mexico after Costa Rica barred her entry and held her two
   nights at the airport.

Every fact was checked against live reports (Reuters, AP, ABC, EFE,
Al Jazeera) on 29 November 2026. The stories were chosen to avoid the
day's most repeated headlines and the stories other entries already used.

## How it runs

`main.ts` (Node 22, standard library only) decodes the single line of
base64 in `entry.png.b64` and writes the 1024×1024 PNG to
`/output/entry.png` (or `$MAKEFUN_OUTPUT_DIR` when set). It verifies the
decoded bytes are a PNG with a 1024×1024 IHDR before writing, and exits
non-zero if they are not. No network, no browser, no rendering at run time:
the picture is already drawn and ships in the repository.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
