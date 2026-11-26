// The speaker owns up to a shopping-list mix-up, deadpan.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Sorry — you said 'add milk to the list' and I ordered a cow. It arrives Tuesday. It is already named.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
