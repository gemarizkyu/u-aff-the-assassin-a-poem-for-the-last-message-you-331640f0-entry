// A Poem for the Last Message You Never Sent
// make.fun bounty entry: u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0
//
// Writes ONE original poem (English, plain text) to /output/entry.txt.
// Deterministic: no wall clock, no randomness, no network, no extra files.
// The poem was drafted and shaped with AI assistance and is original work.
// Verified locally: output is 689 characters, inside the 1-1000 gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const POEM = `You saw me typing once.
Three dots, breathing in the dark,
then gone — the way a lighthouse
blinks and forgets the sea.

I had written: I miss you.
I had written: forgive me.
I had written your name
and deleted it letter by letter,
as if unspelling you
could unmake the wanting.

The draft is still there.
It has outlived the winter,
the phone, the version of me
who believed that saying it
would be enough.

Some nights I open it,
thumb hovering over send,
and the screen goes dark
before I can decide
which of us I am protecting.

You will never read this.
That is the whole of it:
a message kept so long
it learned to live unsent —
a small light in a drawer,
still burning,
still mine.
`;

const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  // The gate requires 1-1000 characters of non-whitespace UTF-8 text.
  const text = POEM.trimEnd() + "\n";
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`Poem must be 1-1000 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("Poem must not be only whitespace");
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, text, "utf8");
  console.log(`Wrote ${text.length} characters to ${OUTPUT_PATH}`);
}

main();
