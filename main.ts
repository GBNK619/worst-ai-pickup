import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Are you a large language model? Because I have already predicted everything you will say tonight.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");

// Read-back validation: the written file must match the line exactly.
const written = readFileSync(outPath, "utf8");
if (written !== LINE + "\n") {
  console.error("Validation failed: entry.txt does not match the line exactly.");
  process.exit(1);
}
console.log(`Wrote entry.txt (${LINE.length} chars). Read-back validation passed.`);
