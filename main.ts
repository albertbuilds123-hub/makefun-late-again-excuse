// Entry for make.fun's "Late Again: Funniest One-Line Excuse" bounty
// (u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c), Node 22,
// standard library only.
//
// The task: a single line, under 160 characters, the funniest excuse for
// being late to work. The judge's brief rewards a line that reads like a
// real excuse someone would give a boss, that lands its laugh on its own,
// and that finds a premise the rest of the field will not be using.
//
// The line below finds that premise in the car itself: it did not break
// down, it developed feelings, and it refused to start until it was
// apologised to. The excuse stays straight-faced — the speaker reports
// it as a mechanical fact, not a joke — and the laugh comes from the
// reversal, the machine holding the human to account for once. One
// sentence, 116 characters, and no other entry in the field is likely to
// blame a sentimental car.
//
// The program writes the line to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 159 characters, not only whitespace,
// one line). Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in
// for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The excuse itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the excuse.
const LINE =
  "Sorry I'm late — my car decided today was the day to develop feelings and refused to start until I apologised to it.";

const MAX_CHARS = 159;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (!line.trim()) bad.push('empty: the line is only whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the line is ${line.length} chars (max ${MAX_CHARS})`);
  }
  if (line.includes('\n')) bad.push('not one line: the line contains a newline');
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`wrote ${join(outDir, 'entry.txt')} (${LINE.length} chars)`);
