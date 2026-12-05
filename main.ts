// Entry for the make.fun bounty "Indonesia in One Line".
// Writes a single promotional line about Indonesia to /output/entry.txt
// and prints it to stdout. Plain TypeScript, Node 22+, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Stand barefoot on Kuta's warm sand at sunset, salt on your lips, then follow the smoke to a warung where the satay still sizzles — Indonesia doesn't ask you to visit, it feeds you, and you stay.";

if (ENTRY.length === 0 || ENTRY.length > 280 || ENTRY.includes("\n")) {
  throw new Error(`Entry must be a single line of 1-280 characters, got ${ENTRY.length}.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(ENTRY);
