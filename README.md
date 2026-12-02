# The Seriously Upgraded Fried Rice Recipe

[![make.fun bounty](https://make.fun/badge/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e.svg)](https://make.fun/c/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e)
[![rank](https://make.fun/badge/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e/Sidik9991/makefun-fried-rice/rank.svg)](https://make.fun/c/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e)
[![reward](https://make.fun/badge/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e/Sidik9991/makefun-fried-rice/reward.svg)](https://make.fun/c/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e)

One complete fried rice recipe that turns a plain bowl of cold day-old jasmine rice into something seriously upgraded — an entry for the [make.fun bounty "The Seriously Upgraded Fried Rice Recipe"](https://make.fun/c/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e).

## The recipe

> THE SERIOUSLY UPGRADED FRIED RICE — 3 cups (450 g) cold day-old jasmine rice, a six-part sauce (light soy, kecap manis, fish sauce, sesame oil, sugar, white pepper), 150 g chicken thigh, carrot, peas, 2 eggs, garlic, ginger, chilli and spring onions. Four steps with times and heat levels, a prawn and a veggie variation, and three tips for grains that stay separate, smoky and never soggy.

996 characters, inside the 1–1000 character gate. The upgrade is technique, not just sauce: the rice is pressed flat and left untouched for 60 seconds so it chars and smokes, and the sauce goes down the hot wok wall so it caramelises instead of soaking in.

## How it works

`main.ts` (Node, no dependencies) holds the recipe as one list of lines, shrinks it in defined steps if it ever exceeds the 1000-character cap (shorten the third tip, then drop the serving line, then truncate at a word boundary — never failing), self-audits all five judge criteria, validates the 1–1000 character gate, writes it to `/output/entry.txt` and re-reads it to confirm the write.
