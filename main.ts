import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `1 kg High-Protein Donuts — fluffy inside, crisp outside. DOUGH: 1000 g high-protein flour, 11 g instant yeast, 120 g sugar, 12 g salt, 2 eggs (100 g), 450 ml milk (35°C), 80 g soft butter, 1 tsp vanilla. Steps: whisk dry; add wet, rest 10 min, knead 10 min; knead in butter 3 min till windowpane; rise 60–90 min till doubled (poke test); roll 1.5 cm, cut 9 cm rings, rest 30 min; fry 175°C, 60–90 sec a side, drain on rack not paper. Toppings: vanilla glaze (200 g icing sugar + 3 tbsp milk) / cinnamon sugar (100 g + 2 tsp). Tips: oil 175°C + dough-scrap test; fry 3 at a time; 10-min rest so strong flour stays soft. "Makes 24 — eat warm, crackling."`;

// The kit requires the entry to be 1–1000 characters; fail loudly instead of
// writing an entry that the server would reject.
if (ENTRY.length < 1 || ENTRY.length > 1000) {
  console.error(`error: entry is ${ENTRY.length} characters, must be 1–1000`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote entry.txt (${ENTRY.length} characters) to ${outDir}`);
