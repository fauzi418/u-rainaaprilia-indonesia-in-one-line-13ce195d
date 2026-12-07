// Entry for the make.fun bounty "Indonesia in One Line".
// Writes a single promotional line about Indonesia to /output/entry.txt
// and prints it to stdout. Plain TypeScript, Node 22+, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Come for Bali's sunset; stay because 17,000 islands keep outbidding it — volcano dawns, jungle rivers, orangutans at breakfast, and rendang worth crossing an ocean for.";

if (ENTRY.length === 0 || ENTRY.length > 280 || ENTRY.includes("\n")) {
  throw new Error(`Entry must be a single line of 1-280 characters, got ${ENTRY.length}.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(ENTRY);
