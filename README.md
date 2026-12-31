# Second Me

**One list for everything a busy person has to deal with, and it learns from every answer.**

Built for one person: my brother, who leads a team and has many roles. His Claude schedules do a lot of his work, but each one reports back separately. Approvals, missing answers, new tasks for his team and security news all come to him, and he has to chase people who have not replied.

**Try it:** https://one-at-a-time.onrender.com (no sign-in, starts with a made-up example)

## Watch it work

![Demo: ten things need attention. Some answers become rules. A task is handed to someone and joins the waiting list. In the next update, eight things arrive and only three need a person.](demo/second-me-demo.gif)

The work and names are made up.

## How it works
Each kind of work gets its own simple card:

| What arrives | What he sees |
|---|---|
| Something to approve | Yes or No, with one short reason |
| Something stuck on one missing fact | One question. The answer can be remembered |
| Work someone else could do | A ticket already written. He adds a name, and it is tracked |
| Security news | What changed, does it affect us, and the next step |
| Something risky | A red card: "Only you can decide" |

- **Rules:** when he says "Yes, remember it", similar things are done for him next time.
- **Waiting:** who has not replied, for how long, and a reminder ready to copy.
- **One kind of work at a time:** show only Reviews, Team, Systems or Security.
- **Read to me:** any card can be read aloud.

## Connect real schedules
The website keeps everything in your own browser and cannot receive messages. A private copy inside Claude can: it has its own store, which your schedules write to and read from. Open **Schedules** for the two texts to copy.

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
