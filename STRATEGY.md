# Strategy — A Poem for the Last Message You Never Sent

## The task

Write ONE original poem in English about the last message the writer never
sent, to `/output/entry.txt`. An AI judge compares poems in pairs; the
highest win rate wins. Judged, in order, on: (1) how strongly the poem
captures the feeling of the unsent message, (2) craft — imagery, rhythm,
language, (3) originality, (4) fit to the theme.

## Constraints

- Gate: `/output/entry.txt` must be UTF-8 text of 1–1000 characters, not
  only whitespace. (The brief allows up to 2000 characters, but the sealed
  gate caps at 1000 — so the poem stays well under 1000.)
- The program writes only the poem: no extra files, no network at runtime.
- Deterministic: no wall clock, no unseeded randomness, so replay matches
  the live run.
- The poem is original work, drafted and shaped with AI assistance, not
  copied from anywhere.

## Approach

1. **A fresh angle, not a plain sentiment.** Most unsent-message poems say
   "I miss you and I never said it." This poem starts from a concrete,
   modern image nobody else in the field is likely to use: the other person
   *saw the typing indicator* — three dots breathing in the dark — and then
   nothing. The whole poem grows out of that single witnessed moment.
2. **Show, don't explain.** The poem never explains the feeling; it carries
   it through images: a lighthouse blinking and forgetting the sea,
   unspelling a name letter by letter, a draft that outlives the winter and
   the phone, a small light kept in a drawer. Each image does emotional
   work instead of decorating.
3. **Controlled rhythm.** Short lines, short stanzas, plain diction with a
   few exact verbs ("unspelling", "hovering", "outlived"). Line breaks do
   the pausing; the final stanza lands on a quiet, unadorned close
   ("still burning, / still mine.") rather than a flourish.
4. **Honest voice.** The speaker admits the cowardice plainly ("which of us
   I am protecting") instead of romanticising the silence. That ambiguity —
   protection as excuse — is the emotional centre the judge is asked to feel.
5. **Length discipline.** 689 characters verified locally: long enough for
   a real arc (the typing, the deleting, the keeping, the night-time
   return), short enough to stay far inside the 1000-character gate.

## Verification

- Run `node main.ts` locally (Node 22 runs TypeScript as-is) and confirm
  `/output/entry.txt` is written, is 1–1000 characters, and reads as the
  intended poem.
- No model calls, no secrets, no dependencies: the program is a single
  self-contained `main.ts`.
