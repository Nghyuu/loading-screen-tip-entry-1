// Loading Screen Tip for Real Life
// Writes one tip to entry.txt in the grader's output directory.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Direct address keeps it in loading-screen voice: fake-helpful, one turn.
const tip =
  "Tip: Your junk drawer is a museum of dead batteries you keep out of respect for their service.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, tip, "utf8");
chmodSync(outFile, 0o644);
