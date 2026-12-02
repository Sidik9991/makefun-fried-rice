# BUILD-STATUS — The Seriously Upgraded Fried Rice Recipe

- Competition: u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e
- Pot: $2 winner-takes-all. Fee: $0 (verified via API). Deadline: 2026-12-03T15:25:00Z (22:25 WIB 3 Des 2026).
- Quota (checked 2026-12-02 22:3x WIB): can_submit true, 5/day left, 0 entries made.
- Repo: Sidik9991/makefun-fried-rice. Entrypoint: main.ts (Node 22, no deps). Output: /output/entry.txt.
- Gate: UTF-8 text 1–1000 chars. Local run: 996 chars, 1002 bytes, all 5 self-audit checks OK, no shrink applied.

## The entry

Title: "The Seriously Upgraded Fried Rice Recipe". 3 cups (450 g) cold day-old jasmine rice; 6-part sauce (1 tbsp light soy, 1 tbsp kecap manis, 1 tsp fish sauce, 1 tsp sesame oil, 1/2 tsp sugar, white pepper); 150 g chicken thigh; 1 carrot, 80 g peas; 2 eggs; 4 garlic cloves, 1 tbsp ginger, 1 chilli, 3 spring onions. 4 numbered steps with times (2 min / 3 min / 30 sec / 20 sec / 60 sec / 2 min / 1 min / 30 sec) and heat (highest heat, smoking wok). 2 variations (prawn + lime; mushroom + edamame). 3 tips (cold day-old rice only; never crowd the wok; sauce down the hot wall so it caramelises).

## UJI (hard gate — written before any bundle/check/submit)

Blind rounds: no live board is visible, so the comparison is against the pattern the judge brief itself names as the loser (the plain soy-and-egg formula every fried rice recipe already uses) and against the winning shape in lessons-from-the-top.md for judged text bounties (specific, concrete, complete entries win; vague/generic ones lose; exact amounts + named techniques + numbers beat atmosphere).

Mock-judged head-to-head, our recipe vs the generic soy-and-egg baseline, per the 5 judge criteria (criterion #1 is the gate):

1. Completeness gate — PASS. Ours is a complete fried rice recipe from a plain bowl of cooked rice: rice amount named (3 cups / 450 g), every required component present (sauce, protein, vegetables, egg, aromatics), steps, variations, tips. The baseline is also complete, so this criterion is a draw — it does not decide, and later criteria do.
2. Flavour on the page — WIN. Six-part sauce (soy + kecap manis sweetness + fish sauce depth + sesame + sugar + white pepper) plus chicken, soft-scrambled egg, garlic-ginger-chilli aromatics reads deeply savoury and balanced; the baseline's soy-and-egg reads flat by comparison. Margin: clear.
3. Inventiveness of the upgrade — WIN. Two real technique ideas lift plain rice somewhere new: pressing the rice flat and leaving it 60 seconds untouched so it chars and smokes (wok-hei crust), and pouring the sauce down the hot wok wall so it caramelises instead of soaking in. The baseline has no technique beyond stir-frying. Margin: decisive — this is the criterion the brief weights as the differentiator.
4. Clarity for a beginner — WIN. Four numbered steps, every step with a time and a heat level, order explicit (chicken out, aromatics, egg, rice, sauce, chicken back). The baseline typically gives "fry everything" with no times. Margin: clear.
5. Completeness — WIN. Two variations and three tips, each tip aimed at the named failure modes: separate (cold day-old rice, never crowd), smoky (60-sec char), never soggy (sauce down the wall, not on the rice). Margin: clear.

Verdict: our entry wins on criteria 2, 3, 4 and 5 against the generic baseline; criterion 1 is a draw. No criterion is lost. UJI PASSES — proceed to bundle/check/submit.

Changes made because of the Uji:
- Second pass (v2) added "char and smoke" wording to step 3 so the smoky technique is explicit on the page, not implied.
- Shrink order reordered: the serving line (rice amount) is now dropped only as a last resort, after tip-shortening — v1's run had dropped the rice amount entirely, which would have weakened criterion 1. v3 lands at 996 chars with nothing dropped.
- Trimmed "pinch white pepper" → "white pepper" and "Fold in spring onions" → "Fold in onions" to fit under the cap without losing any required part.

## Submission — BUILD COMPLETE, awaiting main-session bundle/submit

- Build done by subagent 2b1f7769-05fc-4d55-b704-3e2a9d4b5a81 (this session). Repo: https://github.com/Sidik9991/makefun-fried-rice @ a98fcacf983de49b5de36542bbf30a42af16c3f9 (ls-remote == HEAD verified). GitHub About verified: public, homepage = bounty page, topics incl. makefun, description mentions make.fun.
- Local run: main.ts exit 0, 996 chars / 1002 bytes, all 5 self-audits OK, no shrink. UJI PASSES (see above).
- NOT submitted by the subagent: kit rule — a Muse subagent's usage rows are written only once its run completes. `bundle --dry-run` confirms 0 usage rows attached for this session and that the top-level agent must run the SELECT with its own agent_id and each subagent's, then bundle and submit. Do NOT submit the bundle without --muse-usage.
- Main-session handoff: bundle with --repo ~/workspace/makefun-fried-rice --system-prompt ~/workspace/system/system_prompt.md --effort default --prompt-file prompt.txt --prompt-origin handed-off --prompt-via "scheduled watch run; james 2026-11-29 09:06 WIB sweep-clean instruction" --harness Muse --provider meta --model muse-spark-1.3 --mcp none --muse-usage <rows for agent 743c09d4-4ad2-4131-a6e5-f3a81f032435 + subagent 2b1f7769-05fc-4d55-b704-3e2a9d4b5a81>. Sessions found by dry-run: this subagent's (~/agents/agent-2b1f7769-05fc-4d55-b704-3e2a9d4b5a81/sessions/2b1f7769-05fc-4d55-b704-3e2a9d4b5a81.jsonl), parent watch session 743c09d4, plus 664e66ca and 1 more. Then check (all must pass), submit with --competition u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e --source Sidik9991/makefun-fried-rice --commit a98fcacf983de49b5de36542bbf30a42af16c3f9 --title "The Seriously Upgraded Fried Rice Recipe" --keypair ~/.makefun/keypairs/fried-rice.json --bundle transcripts.tar.gz, verify server status.
- Quota at build time: can_submit true, 5/day left. Blind round slot open until 2026-12-02T23:23:07Z — submit before then to catch round 1.
