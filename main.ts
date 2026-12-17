import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Just one more: writing those six lines myself means maintaining them; installing them means a maintainer who quit in 2019 does — plus 214 of his friends.`;

if (entry.length < 1 || entry.length > 200 || entry.includes("\n")) {
  throw new Error(`Entry must be a single line of 1-200 characters, got ${entry.length}`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
