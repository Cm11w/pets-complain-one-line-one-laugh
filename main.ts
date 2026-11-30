// Pets Complain: One Line, One Laugh — entry for
// make.fun bounty u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1
//
// Writes one line (110 characters) to /output/entry.txt:
// a dog's complaint about its human. The human points at the
// squirrel like it's breaking news — but the dog has known that
// squirrel for four years. They have history.
//
// Deterministic: no input, no network, no randomness, no clock.
// The same bytes come out on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const COMPLAINT =
  "He points at the squirrel like it's breaking news. I have known that squirrel for four years. We have history.";

// The gate allows 1 to 140 characters and rejects whitespace-only text:
// refuse to write anything else rather than submit an entry the
// scorer would mark invalid.
if (COMPLAINT.length < 1 || COMPLAINT.length > 140 || COMPLAINT.trim().length === 0) {
  throw new Error(`complaint is ${COMPLAINT.length} characters, outside the 1-140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", COMPLAINT, "utf8");
