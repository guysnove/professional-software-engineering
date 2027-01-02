---
chapter: 29
lesson: 11
needs:
  - "29.7 the signal that is missing"
  - "29.9 a backup is what you get back"
---

# Case study: five ways back, and none of them worked

January 31, 2017, close to midnight. GitLab, a website where developers keep their code, had trouble with its database. There were two computers: the main one, and a second one with a copy. The copy was lagging behind. A tired engineer wanted to empty the folder of the **copy**, in order to begin it anew. He typed the command, pressed Enter, and after a second or two he noticed: this was the window of the **main** one.

He stopped at once. But about 300 gigabytes were gone already.

## “We have backups”

They did. Several kinds, even. Now they looked for them, one after the other:

| The way back | And? |
|---|---|
| The copy on the second computer | Had just been emptied, in order to begin it anew |
| A backup each night, sent to another company’s storage | The place was **empty**. It had never worked |
| The snapshots of the cloud | Were not switched on for the database computers |
| A snapshot for the trial system, once a day | There was one! By luck, somebody had made an additional one by hand, 6 hours earlier |

The last one saved them. But it was lying on slow disks, and copying took many hours. The website was gone for about **18 hours**. What had been entered in the last 6 hours was lost: about 5,000 projects, 5,000 comments and 700 new accounts. The code of the customers itself was not affected.

{{sim fivebackups}}

## Why did nobody notice it?

This is the real story. The nightly backup used a tool of version 9.2. The database had version 9.6. So the tool stopped each night with an error message. And there was even an **alarm**: an e-mail for each failure. But the receiving mail server refused these e-mails, because a security setting for the sender was missing. So each night, there was an error, and each night, a message about it was thrown away.

Everybody saw: no alarms. So everything must be fine!

::: rule Ask for the good news
Do not rely on a message that comes if something **fails**. Expect one that comes if it has **worked**, and be alarmed if it is missing.
:::

## What GitLab did right

They wrote down everything in a document that the whole world could read along, while it was happening. And thousands of people even watched them repair it, live. Afterward, there was a long report with all mistakes. It looks for the cause in the way of working, and not in the one person. Two of its insights:

- **Nobody was responsible** for the backups. So nobody tested them.
- Two windows that look exactly the same are a trap. So the main computer should look different, in another color, for example.

::: example Five minutes, today
Look for the last backup of something that matters to you. Your photos, your thesis, your program. Not the setting “backup: on”. The **file**. How old is it? How large? Open it. Is that in it which should be in it? Many people who do this for the first time are glad that they have not waited for the day on which they need it.
:::

::: why
Was it not simply the mistake of the one who typed the command? He was tired, it was late, and he wanted to help. In this situation, anybody can mistake one window for the other. A system that can be destroyed by one tired person with one line will be destroyed one day. So the interesting question is not why he made a mistake. It is why the mistake had such a long way free in front of it: no question, no limit, and behind it, no net.
:::

::: mistakes
- **Five ways back that nobody has ever walked.**
- **An alarm that can fail silently.**
- **Working on the main database late at night, alone.**
:::

## Quick check

{{ask ch29-11}}

## Explain it yourself

{{tell ch29-11}}

## Sources

- GitLab, [Postmortem of database outage of January 31](https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/), February 10, 2017.
