// One Word Monday — make.fun entry (program/v1).
// Writes one word that sums up the entrant's Monday to
// /output/entry.txt. Node 22+, stdlib only, no network, deterministic:
// the same fixed word is written on every run, byte for byte.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The entry word, authored in-session against the judge's brief:
// 1) exactly one word about a Monday — nothing else in the file;
// 2) lands a feeling a Monday really has, recognised at once;
// 3) fresh — not the first obvious word anyone would reach for;
// 4) carries wit, so it is more than a flat label for a day;
// 5) works on its own, with no explanation needed.
// Candidates weighed in-session: "Reboot" is true but generic and
// tired; "Grinday" is a fun portmanteau yet leans on the grind cliché;
// "Respawn" lands only for gamers. "Unweekend" won: Monday is the
// day the weekend stops being the weekend — the loss of the weekend
// is the one feeling every Monday shares, and the word names it in a
// single fresh coinage that needs no setup to be understood.
const ENTRY_WORD = "Unweekend";

// Named constants: the gate allows 1-16 characters of UTF-8 text.
const MAX_ENTRY_CHARS = 16;
const OUTPUT_FILE_NAME = "entry.txt";

const outputPath = join(
  process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
  OUTPUT_FILE_NAME,
);

// Validates the word against the gate before anything is written:
// 1-16 characters, exactly one word of letters only (no spaces,
// digits, punctuation or newline), not only whitespace.
function validateEntry(word: string): void {
  if (word.length < 1 || word.length > MAX_ENTRY_CHARS) {
    throw new Error(
      `Entry word invalid: ${word.length} characters (must be 1-${MAX_ENTRY_CHARS})`,
    );
  }
  if (!/^[A-Za-z]+$/.test(word)) {
    throw new Error("Entry word invalid: must be a single word of letters only");
  }
}

validateEntry(ENTRY_WORD);

mkdirSync(dirname(outputPath), { recursive: true });
// No trailing newline: the gate counts every character in the file,
// so the file holds exactly the 9-character word, nothing else.
writeFileSync(outputPath, ENTRY_WORD, "utf8");
console.log(`Wrote ${ENTRY_WORD.length} characters to ${outputPath}`);
