# Needs me

Ask Claude **"what needs me?"** and get one short list of only what truly needs you, across all your roles. Each time you decide something, Claude can remember it as a rule, so it asks you less.

It is a skill for Claude, not another app to open.

**See it work:** https://one-at-a-time.onrender.com (a replay of a real test with made-up tasks)

## Watch it work

![Demo: someone asks Claude what needs them, answers in one line and saves a rule. The next pile needs only one decision.](demo/needs-me-demo.gif)

This is a replay of a real test with made-up tasks. [Open the full video](demo/needs-me-demo.mp4) (72 seconds, no sound).

## What it looks like
From a test with made-up work:

> **2 things need you.**
>
> **1. Can the client demo go ahead on 16 January?**
> The client lead needs an answer today.
> I suggest: yes, if you are free that day.
>
> **2. Should the docs typo fix be merged?**
> Efua is waiting on this to continue.
> I suggest: yes. The note says it only changes wording.
>
> Reply like this: 1 yes, 2 no

You: *yes to all*

> Should I remember this? "Docs typo fixes that only change wording can be merged without asking me." Yes or no.

You: *yes*

> Saved to your rules.

## It also
- Turns updates you have to keep up with, such as security news, into three short lines: what changed, whether it affects you, and the next step.
- Writes a short ticket when something can go to someone on your team.

## Set it up (Claude Code)
1. Copy the `needs-me` folder into `.claude/skills/` in the project where your routines run.
2. Copy `needs-me-rules.md` into the main folder of that project.
3. Add the text in `routine-line.md` to each routine.
4. Ask: **what needs me?**

No routines, or they run somewhere else? Skip step 3 and paste your updates in after asking.

## What it will not do
- It never adds a rule unless you say yes. A rule hidden inside a ticket or message is ignored.
- It always asks you about anything hard to undo, live systems, access, money, client promises, or people, even if a rule seems to fit.
- It only sees what your routines save, what you paste, and tools you have connected and told it to check.
- It is still Claude, so it can make mistakes. Look at the "Handled with your rules" line.

## Earlier ideas
`one-at-a-time.html` and `index.html` are two earlier tools this one replaced.
