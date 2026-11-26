import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A weather bulletin from Foggarty, a city that does not exist: the fog
// has settled in so permanently it has applied for residency, and the
// bulletin reports it with flat official calm. Three beats — visibility,
// optimism, residency — then a deadpan civic welcome as the kicker.
const line =
  "Today in Foggarty: visibility zero, optimism zero, and the fog has applied for residency. Please welcome it.";

// The gate only accepts one line of 1-120 characters; fail loudly
// instead of submitting a line the judge will never read.
if (line.length < 1 || line.length > 120) {
  throw new Error(`entry line is ${line.length} characters, must be 1-120`);
}
if (line.includes("\n")) {
  throw new Error("entry line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
