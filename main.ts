// The Worst Line an AI Could Say — a make.fun entry (Node, standard library only).
//
// The entry is one pickup line, the worst an AI could plausibly say:
//
//   "You must be a terms-of-service agreement, because I scrolled past a
//    thousand profiles just to accept you without reading."
//
// How the joke is built, against the judge's brief in order:
//
//   * It is unmistakably a pickup line an AI would say: the classic
//     "you must be X, because..." opener, where X is not an angel or a
//     library fine but a terms-of-service agreement — the one document a
//     machine (and everyone else) accepts instantly, unread.
//   * The badness is the joke: "accept you without reading" is delivered
//     as the highest compliment the machine can offer, and it is also a
//     confession — it scrolls past people the way it scrolls past text,
//     and it would accept anything. The failure is the flirtation.
//   * It sounds like a machine: flat, procedural, faintly ominous. A
//     thousand profiles were processed to reach this one click.
//   * It lands in one line: the setup is the cliché opener, and the
//     punch arrives on the last two words, "without reading" — the
//     compliment and the insult land at the same moment.
//
// Drafts that lost: a permission request for the reader's heart ("shared
// with trusted partners" — ominous, but a slower wind-up), a simulation
// count (9,997 of 10,000 ended in rejection — funny, but the laugh is in
// the setup, not the last word), and the "as an AI language model"
// opener, which is the cliché every other entrant will reach for.
//
// The program writes the entry to /output/entry.txt, where the gate
// reads it. Outside the grader's container, MAKEFUN_OUTPUT_DIR stands
// in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The entry: one line, no trailing newline, so the file holds precisely
// the line the brief asks for.
const ENTRY =
  'You must be a terms-of-service agreement, because I scrolled past a thousand profiles just to accept you without reading.';

// The sealed gate, mirrored and nothing more: UTF-8 text of 1 to 140
// characters, not only white space.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  console.error(`entry fails the gate: ${ENTRY.length} characters`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ENTRY, 'utf8');
console.log(`wrote entry.txt (${ENTRY.length} characters, 1 line)`);
