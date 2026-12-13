import fs from "node:fs";
import path from "node:path";
import { SENTENCE } from "./sentence.ts";

const TEXT = SENTENCE;

// assertion: the sentence has no trailing whitespace and is 1-199 characters
if (TEXT !== TEXT.trimEnd() || [...TEXT].length < 1 || [...TEXT].length > 199) {
  throw new Error("sentence must be 1-199 chars with no trailing whitespace");
}

const out = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

function validate(text: string): number {
  const length = [...text].length;
  if (length < 1 || length > 199) {
    console.error(`invalid length: ${length} (must be 1-199)`);
    process.exit(1);
  }
  return length;
}

const length = validate(TEXT);

fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, TEXT + "\n", "utf8");

console.log(length);
console.log(TEXT);
