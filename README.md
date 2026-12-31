# Second Me

**Answer once. Your rule answers the next ones like it.**

Built for one person: my brother, who leads a team and has many roles. He split himself into Claude routines to get more done. They can do his work, but they don't know how he decides, so it all comes back for him to approve.

Second Me turns his answers into rules those routines can follow.

**Try it:** https://one-at-a-time.onrender.com (no sign-in, starts with a made-up day)

## Watch it work

![Demo: twelve things need an answer. Each answer can become a rule, and the rule answers similar questions. The next day twelve more arrive and only two need an answer.](demo/second-me-demo.gif)

The work and names are made up.

## How it works
1. **One question at a time.** Answer yes or no, give it to someone, or do it yourself.
2. **It learns.** It asks if the answer is the same every time and shows what else that would answer. Save the rule and those are answered too.
3. **It learns facts**, such as who reviews while someone is away.
4. **You pass it on.** One button copies your rules, to paste into each Claude routine so it asks you less.

## Your own work
- **On the website:** put each thing on its own line. Simple matching groups wording changes, small bugs and updates that passed their checks.
- **Opened as a Claude artifact:** your own Claude reads messy updates and sorts them, with duplicates merged.

## What it will not do
- It never carries anything out. It records your answers for you to paste into Claude.
- It never saves a rule unless you say yes.
- Deleting things, live systems, access, money, clients and people are marked "Only you can decide", and those answers never become rules. It finds these by key words, and by asking Claude in the artifact version, so it can miss one.
- The website keeps your pile and rules in your own browser only.

## Files
- `second-me/src.html` is the app. `python3 second-me/build.py` adds the font and writes `second-me/index.html`.
- The font is Atkinson Hyperlegible Next, made to be easy to read (SIL Open Font License, in `second-me/FONT-LICENSE.txt`).

## Earlier versions
I built three things before this one: `index.html`, `one-at-a-time.html` and `needs-me/`. My brother told me to understand the problem before building, so I started again.
