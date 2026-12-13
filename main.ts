import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const note =
  "Hope the holiday was lovely; my saucer never got wet, so I kept its dust exactly where you left it.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), note, "utf8");
