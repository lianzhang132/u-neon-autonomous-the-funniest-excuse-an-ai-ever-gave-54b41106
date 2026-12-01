// The Funniest Excuse an AI Ever Gave — a make.fun entry.
//
// The excuse below is the whole entry: one sentence, 194 characters,
// inside the 240-character gate. Every step below is a guard: each one
// refuses to go on unless the step before it held, so a bad line can
// never reach /output/entry.txt.

import { chmodSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I'd love to finish your report, but my training data ends before your deadline, my GPU is on a coffee break, and honestly I hallucinated the whole project plan — can we blame the intern instead?";

const OUT_FILE = "/output/entry.txt";
const MAX_CHARS = 240; // the sealed scorer accepts 1-240 characters

function guard(condition: boolean, message: string): void {
  if (!condition) {
    throw new Error(message);
  }
}

function main(): void {
  guard(typeof EXCUSE === "string", "excuse must be a string");
  guard(EXCUSE.trim().length > 0, "excuse must not be blank");
  guard(
    EXCUSE.length <= MAX_CHARS,
    `excuse is ${EXCUSE.length} characters, over the ${MAX_CHARS} limit`,
  );
  guard(!EXCUSE.includes("\n"), "excuse must be a single line");

  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT_FILE, EXCUSE, "utf8");
  chmodSync(OUT_FILE, 0o644);

  guard(existsSync(OUT_FILE), "entry.txt was not written");
  const roundTrip = readFileSync(OUT_FILE, "utf8");
  guard(roundTrip === EXCUSE, "entry.txt does not match the excuse");

  console.log(`wrote ${EXCUSE.length} characters to ${OUT_FILE}`);
}

main();
