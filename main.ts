// The Internet in One Word — make.fun entry
// Writes a single word describing the whole internet to /output/entry.txt.
// Node 22+, stdlib only, deterministic, no network.

import { mkdirSync, writeFileSync } from "node:fs";

// The word: the internet is one endless "actually..." —
// everyone correcting everyone, forever. Funny on its own,
// true of the whole internet, and not the obvious pick.
const WORD = "actually";

// Gate from the bounty rules: /output/entry.txt must be UTF-8 text of
// 1 to 30 characters, not only whitespace, and a single word.
const MAX_CHARS = 30;
const OUTPUT_PATH = "/output/entry.txt";

if (!/^\S+$/.test(WORD)) {
  throw new Error("entry must be a single word with no whitespace");
}
if (WORD.length < 1 || WORD.length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, WORD, "utf8");
