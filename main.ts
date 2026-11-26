// main.ts — entrypoint: compose the one-line out-of-office reply and
// write it to /output/entry.txt for the judge.
//
// The reply is assembled by src/ooo.ts from four beats (apology, return
// date, handoff, punchline) so the program owns the joke instead of
// pasting a string literal. Output dir honours OUTPUT_DIR for local runs;
// the sandbox run uses /output.
import { composeReply } from "./src/ooo.ts";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const { line, validation } = composeReply();

if (!validation.ok) {
  console.error(`reply failed validation: ${validation.reasons.join("; ")}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
// No trailing newline: the gate counts the file's characters and a stray
// newline would read as a second line.
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
const bytes = Buffer.byteLength(line, "utf8");
console.log(
  `wrote ${line.length} chars (${bytes} bytes) to ${join(outDir, "entry.txt")}`,
);
console.log(line);
