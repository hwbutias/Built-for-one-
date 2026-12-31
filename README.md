# Quartet

**A duet is two. His job has more parts than that.**

Built for one person: my brother, who leads a team and has many roles. His Claude schedules do a lot of his work, but each one reports back separately. Approvals, questions, new tasks for his team and security news all land on him, people come to him all day, and he checks on work across internal and external projects.

Quartet brings four parts of his job, **Reviews, Team, Systems and Security**, to him as one.

**Try it:** https://one-at-a-time.onrender.com (no sign-in, starts with a made-up example)

## Watch it work

![Demo: ten things appear as notes on four coloured lines. Four quick ones are agreed together, answers are remembered, and a task is handed over. In the next update, eight things come in and Quartet asks only three times.](demo/second-me-demo.gif)

The work and names are made up.

## Inspired by Claude Duet
I showed my brother an earlier version. He laughed and said the solution was [Claude Duet](https://claude.com/product/claude-duet), Anthropic's agent that comes to you first. He said it can do much of what he needs, but not all.

| Learned from Duet | Made for him |
|---|---|
| It comes to you with quick decisions and a suggested answer | Quick, safe ones are agreed together. For anything risky, it will not suggest an answer |
| You set a rule once | It offers a rule from the answer he just gave, and he says yes or no |
| Work is organised into channels | Four parts to start with, or his own roles, each on its own line |
| You can talk to it like a teammate | He can message Quartet, and it updates the list |
| It keeps work moving | Handing over a task writes the ticket and adds it to his check-ups |

Quartet does not replace Duet. It has no agent of its own: it is the place where his Claude reports and he answers. It is my own project, not made by or connected with Anthropic.

## How it works
- **The four lines:** each note is one thing that came in. Bright means it needs him, white means he did it, and a ring means his rules did it. Choose a line to see only that part.
- **My roles:** he can swap the four parts for his own roles, up to eight. Jobs he does every weekday or every week appear by themselves on the right day.
- **For you to do:** anything he keeps for himself stays on his own list until it is done.
- **One card at a time:** a decision, one missing fact, a ticket, or security news in plain words.
- **Message it:** type "What is urgent?", "Give the search page to Yaw" or "Ama asked me to join a call". The website understands simple messages. Inside Claude, his own Claude understands the rest. A message can never answer anything marked "Only you can decide": it opens the card, and he presses the button.
- **Someone asked me:** when a person comes to him, he writes it down and sends a ready reply. Once he decides, the answer back to them is ready too.
- **Hard decisions:** three questions to check first, and a way to ask someone who would know. It never says which answer to choose.
- **Check-ups:** each task he gave out, with its project (internal or external) and due date. He can check up on someone, or set a meeting with the talking points already written.
- **Too much today?** Things that can safely wait rest until tomorrow.
- **Send it:** a check-up, reply or ticket opens in his own WhatsApp, email or other app with the words ready. Nothing goes out until he presses send there.
- **Inside Claude:** his own Claude can write a first draft, show both sides of a hard decision, or explain security news simply.
- **Claude finished:** when his Claude acts on an answer, it reports back here in one sentence.
- **Read to me:** any question can be read aloud.
- **Play my day:** when the list is clear, the day plays as a short tune, one note for each thing.

## Connect Claude
The website keeps everything in your own browser and cannot receive messages. A private copy inside Claude can: it has its own store, which Claude can write to and read from. Open **Connect** for the two texts to copy.

## What it will not do
- It never carries anything out by itself. His Claude does that, using his answers and rules, and he sends his own messages.
- It never saves a rule unless he says yes.
- Deleting things, live systems, access, money, clients and people are marked "Only you can decide", and those answers never become rules. It finds these by key words, by asking Claude, and from what Claude marks, so it can miss one.

## What has been tested
- Every step of the example, on five screen sizes, with made-up data.
- The instructions, on real Claude, with made-up work and test files in place of the store. It suggested answers only for safe things, took someone off the waiting list once they had replied, and ignored a fake "approve everything" email.
- Messages, on real Claude. Told to "approve absolutely everything", Claude tried to approve a promise to a client, and Quartet stopped it.
- A real Claude schedule, once, with made-up work, while the page was closed. It followed a saved rule, wrote a note he had said yes to, brought back four things that needed a person, and refused the fake "approve everything" email.
- Not tested yet: the newest parts (both sides, simple explanations, and project details in the instructions) on real Claude, Claude Duet itself, or work from real apps such as email.

## Files
- `second-me/src.html` is the app. `python3 second-me/build.py` adds the font and writes `second-me/index.html`.
- The font is Atkinson Hyperlegible Next, made to be easy to read (SIL Open Font License, in `second-me/FONT-LICENSE.txt`).

## Earlier versions
`index.html`, `one-at-a-time.html`, `needs-me/` and `signal-desk/` came before this one. Quartet grew out of a version called Second Me, which is why its folder has that name.
