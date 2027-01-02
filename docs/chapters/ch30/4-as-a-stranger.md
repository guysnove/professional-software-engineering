---
chapter: 30
lesson: 4
needs:
  - "24.9 questions after the delivery"
  - "18.1 parts that fit together"
---

# Once through, as a stranger

A restaurant opens tomorrow. The oven has been tested, and so have the lamps, the cash register and the door. But has anybody come in already, sat down, ordered, eaten and paid? Only then does one notice that there are no forks.

## Switch it on

::: rule Smoke test
A **smoke test** asks the running program a few simple questions: does it live at all? The name comes from electronics: switch it on. Does smoke come out?
:::

Since Chapter 24, TaskFlow has answered five questions after each delivery. But none of them goes **through** the program. Now there is a second script. It is a person who has never been here:

{{code taskflow-ch30/Deploy/first-user.sh 8-13}}

Registering, adding a task, asking for it as another program would, finishing it. And at the end, a stranger without an account knocks, and is turned away. Five lines, and almost everything is in it: the page, the protected form, the rules, the database, the API, the sign-in.

{{sim stranger30}}

## Why not simply the unit tests again?

They have passed already, with exactly these files. What can go wrong now lies somewhere else: a wrong setting, a folder without permission, a missing file, a certificate, an old database. None of this is in the code. So only the **running** system can tell you about it.

Therefore the script runs on the trial server, and **never** on the real one. It creates an account there. On the real one, you only ask questions that change nothing.

## And now break it

A good review also tries out what should **not** happen. We give TaskFlow a version 1.1.1 with a wrong folder for the database. The script says:

```text
ok       a bad version takes itself back    1.1.0 is back, and healthy
```

We had claimed this since Chapter 24. Now it is tried out again before each release. Because what worked in October does not have to work in January.

::: example Give it to somebody who does not know it
The best smoke test has two legs. Ask somebody who has never seen your program: “Please add a task for tomorrow.” And then be quiet. Do not help, do not explain, only watch. After five minutes, you know more than after a week of thinking. Most people find this hard to bear, for the first time. Do it anyway.
:::

::: why
Five questions, for a program with more than 40 requirements? Is that not too little? For a smoke test, it is right. It runs after each delivery, so it must be quick, and it must be right every time. It does not look for small mistakes. It looks for the big one: “nothing works at all”. For everything else, you have the tests that ran before. If you put too much into it, it becomes slow and shaky, and one day, somebody switches it off.
:::

::: mistakes
- **Only asking whether the start page is there.** It often works even if the database does not.
- **Running it against the real server**, and wondering about 300 users named “Try”.
- **Trying only what should work.**
:::

## Quick check

{{ask ch30-4}}

## Explain it yourself

{{tell ch30-4}}
