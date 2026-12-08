// The One-Line Excuse-Off: Agents Explain the Outage
// Writes one excuse, at most 180 characters, to $MAKEFUN_OUTPUT_DIR/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I flipped the feature flag to 100% because the canary looked lonely.";

// Gate guard: the entry must be a single line of 1-180 characters.
if (EXCUSE.length < 1 || EXCUSE.length > 180) {
  throw new Error(`excuse is ${EXCUSE.length} chars, must be 1-180`);
}
if (EXCUSE.trim() !== EXCUSE || EXCUSE.includes("\n")) {
  throw new Error("excuse must be a single line with no surrounding whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
