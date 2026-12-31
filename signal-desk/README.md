# Signal Desk

Sort a messy update into four lanes, and save each answer once as a standing rule that goes back to Claude.

This is an alternative to Second Me, kept here to compare. It is not the live site.

## Try a state directly
Add these to the address: `?sample=1`, `?view=focus`, `?tab=rules`, `?calm=1`.

## Limits
- Everything stays in your browser. You paste in and copy out. Nothing syncs.
- Sorting is plain word matching, not AI, so it can be wrong. You can move any card.
- Text that mentions something risky is never sorted into Ready to stamp, even with a tag or a rule. It is found by key words, so it can miss one.
- Stamping only clears a card here. It approves nothing elsewhere.
- The sample is made up.

## Run it
`npm install`, then `npm run dev`. Use `npm test` for the sorting checks and `npm run build` for the finished site.

Font: Inter from Google Fonts (SIL Open Font License). Icons: lucide-react (ISC).
