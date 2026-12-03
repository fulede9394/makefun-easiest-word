// Entry writer for "The Easiest Bounty in the World".
// The whole contest is choosing one word well. This program writes that
// one word — petrichor, the smell of earth after rain — to entry.txt.

import * as fs from "node:fs";
import * as path from "node:path";

interface EntrySpec {
  /** The single word that is the entire entry. */
  word: string;
  /** File name inside the output directory. */
  fileName: string;
  /** Text encoding for the written file. */
  encoding: BufferEncoding;
}

const ENTRY_SPEC: EntrySpec = {
  word: "petrichor",
  fileName: "entry.txt",
  encoding: "utf8",
};

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return "/output";
}

function validateEntry(spec: EntrySpec): void {
  const trimmed = spec.word.trim();
  if (trimmed.length === 0) {
    throw new Error("entry word must not be empty or whitespace-only");
  }
  if (trimmed.length > 280) {
    throw new Error("entry word exceeds the 280 character limit");
  }
  // The judge's first criterion: the entry must be exactly one word.
  if (/\s/.test(trimmed)) {
    throw new Error("entry must be exactly one word with no whitespace");
  }
  if (/[^A-Za-z]/.test(trimmed)) {
    throw new Error("entry must contain only letters");
  }
}

function writeEntry(spec: EntrySpec, outputDir: string): string {
  fs.mkdirSync(outputDir, { recursive: true });
  const target = path.join(outputDir, spec.fileName);
  fs.writeFileSync(target, spec.word + "\n", { encoding: spec.encoding });
  return target;
}

function main(): void {
  validateEntry(ENTRY_SPEC);
  const outputDir = resolveOutputDir();
  const written = writeEntry(ENTRY_SPEC, outputDir);
  const bytes = fs.readFileSync(written, { encoding: ENTRY_SPEC.encoding });
  if (bytes !== ENTRY_SPEC.word + "\n") {
    throw new Error("written entry does not match the expected word");
  }
  console.log(`wrote ${written}`);
}

main();
