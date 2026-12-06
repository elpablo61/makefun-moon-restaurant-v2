import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "The $38,000 tasting menu floated off my plate in the low gravity, the waiter slapped a $4,000 surcharge on the crater view, and the soup course never came back, so eat before you board: the Earthrise is the only course that arrives.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
