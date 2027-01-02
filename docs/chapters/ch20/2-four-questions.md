---
chapter: 20
lesson: 2
needs:
  - "20.1 eyes of an attacker"
---

# Four questions

Before a mountain tour, experienced hikers sit down at a table with a map. Where do we go? What could happen on the way: a thunderstorm, a broken bridge, a twisted ankle? What do we take along for it? And in the evening, back home: had we thought of everything? This takes half an hour, and nobody calls it a waste of time.

## A threat model

Adam Shostack has reduced this to four questions:

::: rule Four questions
1. What are we working on?
2. What can go wrong?
3. What are we going to do about it?
4. Did we do a good job?
:::

The answer to the first one is a drawing. Draw where data goes, and where it crosses a **border**: from something that you do not control to something that you do.

{{fig ch20-borders | The browser of a visitor, a border, then the TaskFlow app. From there, further borders lead to the disk with database and logs, and to the mail server | TaskFlow and its borders. At each dashed line, ask: what could go wrong here?}}

## What can go wrong? Six kinds

So that you do not forget anything, go through this list at each border. At Microsoft, it is called STRIDE, after its first letters in English:

| Kind | At TaskFlow, for example |
|---|---|
| Pretending to be somebody else (*spoofing*) | Guessing Ana’s password |
| Changing something (*tampering*) | Adding `"done": true` to the request |
| Denying it later (*repudiation*) | “I have not deleted that!” |
| Reading something (*information disclosure*) | Trying `/tasks/17`, `/tasks/18` |
| Bringing it to a stop (*denial of service*) | Ten thousand requests a second |
| Getting more rights (*elevation of privilege*) | Becoming the administrator |

## And then?

There are four answers for each danger: **do something** about it, **leave out** the thing, **hand it over** to somebody (a payment service keeps the card numbers, and not you), or **accept** it. Accepting is allowed, if it is written down: what, why, and until when.

{{sim tour}}

::: example Two accepted ones
If you register in TaskFlow with an address that exists already, it says so. With this, somebody can find out who has an account. We have accepted it: otherwise, people would not understand why it does not work, and the number of tries is limited.

And somebody can lock Ana out for five minutes by typing in wrong passwords. Without the lock, guessing would be easier. This is worse.
:::

::: why
Is this not a job for specialists? Specialists find more, and for a bank, you need them. But they see your program for two weeks. You see it every day. And you are the only one who knows at the moment of writing: “This number comes from outside, and I hand it on without checking.” Half an hour with a pencil finds more than you would think.
:::

::: mistakes
- **A document of 60 pages** that nobody reads again. Ours has two.
- **Dangers without a test.** In our table, each line names the test that watches over it.
- **Never looking at it again.** Whenever a new border is added, it is time.
:::

## Quick check

{{ask ch20-2}}

## Explain it yourself

{{tell ch20-2}}

## Source

- Adam Shostack, [Four Question Frame for Threat Modeling](https://github.com/adamshostack/4QuestionFrame).
