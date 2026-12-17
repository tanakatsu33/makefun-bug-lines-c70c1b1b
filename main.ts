// make.fun entry: writes one self-incriminating bug report subject line
// to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The complaint: the reporter blames the app...
const COMPLAINT = "Maps drove me straight into a lake";
// ...then lists their own settings, escalating until the confession.
const CONFESSION =
  " after I ticked Avoid Highways, Avoid Tolls, and finally Avoid Roads";

const ENTRY = COMPLAINT + CONFESSION;

// Spec guards: 1-200 characters, a single line.
if (ENTRY.trim().length === 0) throw new Error("entry is empty");
if (/[\r\n\u2028\u2029]/.test(ENTRY)) throw new Error("entry contains a line break");
if ([...ENTRY].length > 200) throw new Error("entry exceeds 200 characters");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
