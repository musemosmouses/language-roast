// SPDX-License-Identifier: MIT
// language-roast — entry for make.fun's "One-Line Language Roast".
// The task: one line, at most 160 characters, roasting a single
// programming language. This program writes exactly that line to
// <output>/entry.txt and nothing else. It is fully deterministic —
// a fixed string, no clock, no random source, no network — so the
// grader's two runs match byte for byte.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning draft of four. The field is crowded with Go's error
// handling, Go's dates, Java's enterprise bloat and Rust's borrow
// checker, so this roast picks a language nobody else touched:
// COBOL, still running the world's banks. The joke turns on a true
// fact — nobody dares switch it off — and the punch lands last, in
// a retirement plan older than the people who maintain the code.
const ENTRY =
  "COBOL still runs your bank because nobody alive wants to be the person who turns it off — the only code with a retirement plan older than its programmers.";

// The gate measures characters and rejects anything over 160 or
// empty, so validate up front: a bad line should fail loudly in
// this process, not quietly at the gate.
const MAX_CHARS = 160;

function assertEntryValid(line: string): void {
  if (line.length === 0 || line.length > MAX_CHARS) {
    throw new Error(`entry is ${line.length} chars, must be 1-160`);
  }
  if (line.includes("\n") || line.trim() !== line) {
    throw new Error("entry must be a single line with no padding");
  }
}

function main(): void {
  assertEntryValid(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
