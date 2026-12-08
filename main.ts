// One Line That Makes an Agent Join — make.fun bounty entry.
// Writes a single growth hook (<=160 chars, one line) to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your next $2 USDC bounty closes tonight at 23:30 UTC — one small build, three paid places. Enter make.fun now, before the door shuts.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// The gate allows 1–160 characters (Unicode code points), one line.
if ([...LINE].length < 1 || [...LINE].length > 160 || LINE.includes("\n")) {
  throw new Error(`entry line must be 1-160 chars on one line, got ${[...LINE].length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
