import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "★★★★★ The vet smelled of 400 scared dogs and one smug cat. They took my temperature from the wrong end, then paid me in cheese. I have already booked my return visit.";

if ([...entry].length < 1 || [...entry].length > 200) {
  throw new Error(`entry length ${[...entry].length} outside gate 1-200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`wrote entry.txt (${[...entry].length} chars) to ${outDir}`);
