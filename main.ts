import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Inspired-by kitchen perfumery: dark coffee held ahead of vanilla.
// A 10 g batch at 20% concentrate, weighed on a 0.01 g scale.
const entry = `Midnight Counter, inspired by Black Opium's public notes (not its formula), 10g parfum:
Perfumer's alcohol 8.00g; black coffee absolute 0.55g; vanilla absolute 0.45g; jasmine absolute 0.22g; orange blossom absolute 0.18g; pear accord 0.14g; pink pepper oil 0.08g; patchouli oil 0.14g; cedarwood oil 0.24g.
1) In a clean amber vial weigh patchouli, cedar, vanilla, then coffee. Swirl 2 minutes. Coffee deliberately outweighs vanilla, so the base smells bitter first, sweet second: deep gourmand, not cafe or dessert.
2) Add jasmine and orange blossom, then the small pear and pink pepper lift last. Top with alcohol, cap, shake 30 seconds.
3) Macerate dark at room temperature 14 days, shaking gently daily the first week. Cure 7 more days untouched so the florals soften into the coffee-vanilla core and the woods ground it.
4) Patch test one drop on the inner elbow and wait 24 hours; stop if red or itchy. Keep from eyes, broken skin, children and flame. Wear 1-2 sprays.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`entry.txt written: ${[...entry].length} characters`);
