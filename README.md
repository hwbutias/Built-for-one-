# Second Me

**One place for everything your Claude schedules bring back.**

Built for one person: my brother, who leads a team and has many roles. His Claude schedules do a lot of his work, but each one reports back to him separately, and he still has to chase people who have not replied.

Second Me gathers it in one place. He answers one question at a time, and his answers become rules, so he is asked less.

**Try it:** https://one-at-a-time.onrender.com (no sign-in, starts with a made-up example)

## Watch it work

![Demo: twelve things need an answer. Each answer can become a rule that answers similar ones. Work given to someone joins a follow-up list. A week later twelve more arrive and only two need an answer.](demo/second-me-demo.gif)

The work and names are made up.

## How it works
1. **The dial.** Each ring is a schedule. Each bead is something it brought back.
2. **One question at a time.** Answer yes or no, give it to someone, or do it yourself.
3. **It learns.** Save an answer as a rule, and similar questions are answered too.
4. **Waiting on others.** Work you give to someone goes on this list, with how long it has been and a reminder ready to copy.

## Connect real schedules
The website keeps everything in your own browser and cannot receive messages. A private copy inside Claude can: it has its own store, which your schedules write to and read from. Press **Connect my schedules** for the two texts to copy.

## What it will not do
- It never carries anything out. Your schedules do that, using your answers and rules.
- It never saves a rule unless you say yes.
- Deleting things, live systems, access, money, clients and people are marked "Only you can decide", and those answers never become rules. It finds these by key words, by asking Claude, and from what your schedules mark, so it can miss one.

## What has been tested
- Every button, on five screen sizes, with made-up data.
- The schedule text, on real Claude, with made-up work and test files in place of the store. It followed a saved rule, added a follow-up, ignored a fake rule hidden in an email, and took someone off the list only once they had really replied.
- Not tested yet: a real schedule writing to the page while it is open.

## Files
- `second-me/src.html` is the app. `python3 second-me/build.py` adds the font and writes `second-me/index.html`.
- The font is Atkinson Hyperlegible Next, made to be easy to read (SIL Open Font License, in `second-me/FONT-LICENSE.txt`).

## Earlier versions
`index.html`, `one-at-a-time.html`, `needs-me/` and `signal-desk/` came before this one. My brother told me to understand the problem before building, so I started again.
