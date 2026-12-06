import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "The $38,000 tasting menu floated off my plate in the low gravity, the waiter charged extra for the crater view, and the soup course never came back, so come for the Earthrise and eat before you board.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
