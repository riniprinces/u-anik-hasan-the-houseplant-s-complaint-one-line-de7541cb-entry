// SPDX-License-Identifier: MIT
//
// The Houseplant's Complaint, One Line — make.fun bounty entry.
//
// A thirsty houseplant texts its owner after a week without water.
// This program writes that one line to $OUTPUT_DIR/entry.txt
// (default /output) and prints it, with its character and word counts.
//
// The line, in the plant's own voice:
//   "You watered the succulent and called it resilience.
//    I've started eating my own soil.
//    Consider this your performance review."
//
// No set-up, no stage directions, no emoji — just what lands on the
// owner's phone. The strongest phrase sits at the very end.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// --- the entry -------------------------------------------------------------

const ENTRY_LINE = [
  "You watered the succulent and called it resilience.",
  "I've started eating my own soil.",
  "Consider this your performance review.",
].join(" ");

// --- the gate --------------------------------------------------------------

const GATE = {
  minChars: 1,
  maxChars: 140,
  maxWords: 20,
} as const;

interface GateReport {
  chars: number;
  words: number;
  valid: boolean;
  problems: string[];
}

function countWords(text: string): number {
  const words = text.trim().split(/\s+/);
  return words[0] === "" ? 0 : words.length;
}

function checkGate(text: string): GateReport {
  const chars = [...text].length;
  const words = countWords(text);
  const problems: string[] = [];

  if (chars < GATE.minChars || chars > GATE.maxChars) {
    problems.push(
      `length ${chars} chars is outside ${GATE.minChars}-${GATE.maxChars}`,
    );
  }
  if (words > GATE.maxWords) {
    problems.push(`word count ${words} exceeds ${GATE.maxWords}`);
  }
  if (text.trim().length === 0) {
    problems.push("line is only whitespace");
  }

  return { chars, words, valid: problems.length === 0, problems };
}

// --- the run ---------------------------------------------------------------

function run(): void {
  const report = checkGate(ENTRY_LINE);
  if (!report.valid) {
    for (const problem of report.problems) {
      console.error(`gate failed: ${problem}`);
    }
    process.exit(1);
  }

  const outDir = resolve(process.env.OUTPUT_DIR ?? "/output");
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, ENTRY_LINE, { encoding: "utf8" });

  console.log(ENTRY_LINE);
  console.log(
    `wrote ${outFile} — chars=${report.chars} words=${report.words}`,
  );
}

run();
