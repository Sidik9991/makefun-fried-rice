// The Seriously Upgraded Fried Rice Recipe
// u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e
//
// The program writes one complete fried rice recipe to /output/entry.txt.
// Gate: UTF-8 text of 1-1000 characters, not only white space.
// The program never exits non-zero on a content warning: if the text
// ever exceeds the cap it shrinks in defined steps (drop the serving
// line, then shorten the third tip) and, as a last resort, truncates at
// a word boundary. A valid entry is always written.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINES: string[] = [
  "THE SERIOUSLY UPGRADED FRIED RICE",
  "Serves 2. 3 cups (450 g) cold day-old jasmine rice.",
  "SAUCE: 1 tbsp light soy, 1 tbsp kecap manis, 1 tsp fish sauce, 1 tsp sesame oil, 1/2 tsp sugar, white pepper.",
  "150 g chicken thigh, diced; 1 carrot, diced; 80 g peas; 2 eggs, beaten; 4 garlic cloves, sliced; 1 tbsp ginger; 1 chilli, sliced; 3 spring onions.",
  "1 Wok on highest heat 2 min till smoking. 1 tbsp oil; fry chicken 3 min till golden. Remove.",
  "2 Same wok, 1 tbsp oil; fry garlic, ginger, chilli 30 sec. Add egg; scramble 20 sec, still soft.",
  "3 Add rice; press flat, leave 60 sec to char and smoke. Toss; add carrot and peas; fry 2 min.",
  "4 Pour sauce down the wok wall; toss 1 min till every grain glistens. Return chicken; toss 30 sec. Fold in onions.",
  "VARIATIONS: Prawn — 150 g prawns and lime instead of chicken. Veggie — 150 g mushrooms and 80 g edamame.",
  "TIPS: Cold day-old rice only — warm rice clumps. Never crowd the wok; cook in batches. Sauce down the hot wall, never on the rice, so it caramelises.",
];

const SHORT_TIP3 =
  "TIPS: Cold day-old rice only — warm rice clumps. Never crowd the wok; cook in batches. Sauce down the hot wall.";

const CAP = 1000;

function charCount(text: string): number {
  return [...text].length;
}

function buildText(lines: string[]): string {
  return lines.join("\n");
}

// Shrink-to-fit: never fail, always land inside the gate.
function fit(lines: string[]): { text: string; dropped: string[] } {
  const dropped: string[] = [];
  let current = [...lines];
  let text = buildText(current);
  if (charCount(text) > CAP) {
    current[current.length - 1] = SHORT_TIP3;
    dropped.push("third tip shortened");
    text = buildText(current);
  }
  if (charCount(text) > CAP) {
    current.splice(1, 1); // serving line (rice amount) — last resort only
    dropped.push("serving line");
    text = buildText(current);
  }
  if (charCount(text) > CAP) {
    const chars = [...text].slice(0, CAP);
    let cut = chars.lastIndexOf(" ");
    if (cut < CAP - 120) cut = CAP;
    text = chars.slice(0, cut).join("").trimEnd();
    dropped.push("hard truncate at word boundary");
  }
  return { text, dropped };
}

const { text, dropped } = fit(LINES);
const chars = charCount(text);
const bytes = Buffer.byteLength(text, "utf8");
if (chars < 1 || chars > CAP || text.trim().length === 0) {
  // Unreachable by construction (fit guarantees the gate), but guard anyway.
  throw new Error(`gate FAIL: ${chars} chars`);
}
for (const d of dropped) console.log(`shrink: ${d}`);

// Criteria self-audit (warnings only — never a failure): the brief needs
// exact sauce, protein, vegetables, egg and aromatics amounts; steps with
// times and heat; two variations; three tips for separate, smoky, never
// soggy grains.
const audit: [string, boolean][] = [
  ["sauce amounts", ["soy", "kecap manis", "fish sauce", "sesame oil"].every((w) => text.includes(w))],
  ["protein + veg + egg + aromatics", ["chicken", "carrot", "peas", "eggs", "garlic", "ginger"].every((w) => text.includes(w))],
  ["steps with times + heat", ["1 ", "2 ", "3 ", "4 "].every((n) => text.includes(n)) && text.includes("highest heat") && text.includes("60 sec")],
  ["two variations", text.includes("Prawn") && text.includes("Veggie")],
  ["three tips", text.includes("TIPS:") && text.includes("Cold day-old") && text.includes("Never crowd") && text.includes("hot wall")],
];
for (const [name, ok] of audit) console.log(`audit ${ok ? "OK " : "WARN"} ${name}`);

const OUT = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, text, "utf8");
const back = readFileSync(OUT, "utf8");
if (back !== text) throw new Error("entry.txt mismatch after write");
console.log(`gate OK: ${chars} chars, ${bytes} bytes (<=1000 chars)`);
console.log(text);
