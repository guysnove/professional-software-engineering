---
chapter: 21
lesson: 5
needs:
  - "21.1 a photo with a message"
  - "7.8 comments say why"
---

# A history that speaks

In an old family album, there are two kinds of photos. On the back of some, it says: “Aunt Mary, the day before she left for Canada, 1962.” On the others, it says: “photo”. Both were just as much work to take. Only the first kind still tells you something.

## Two histories of the same week

```text
8f31c02 fix                              5d10e9a Refuse a discount above 100 percent
77ab9d1 more changes                     1c94f20 Round the total once, at the end
e0c2741 wip                              b7a3350 Read the tax from the settings
19d8f3c fix again                        90e4c18 Add a discount to the invoice
```

A customer calls: since Tuesday, the totals are wrong. On which side do you find it faster?

::: rule A good message
The first line completes the sentence: “**If you take this commit, it will …**” At most 72 characters. Then an empty line. Then the **why**. What has changed can be seen in the difference.
:::

```text
Show only the overdue tasks

Ana has 60 open tasks and looks for the late ones each morning.
A task that is due today is not overdue yet.

FR-LIST-2
```

{{sim album}}

## One thought for each commit

If you need an “and” in the first line, it is probably two commits. Why does this matter?

- **Taking back:** you want to undo the discount, but not the repair of the rounding.
- **Searching:** the tool from lesson 7 finds *one* commit. It helps little if it contains 40 changes.
- **Reading:** first a commit that only renames, and then one that really changes something. Nobody finds the second one if it is in the first.

## What does not belong in it

| | Why |
|---|---|
| Passwords and keys | Git never forgets (20.7) |
| What the compiler creates (`bin`, `obj`) | Anybody can make it again. Put it into `.gitignore` |
| Large films and databases | Everybody has to carry them along forever |
| Your personal settings | They bother the others |

::: example The end of a line
Windows ends a line with two invisible characters, Linux and macOS with one. If Ben saves a file of Ana’s, it suddenly looks as if *each* line had changed. TaskFlow now has a file `.gitattributes` with the line `* text=auto eol=lf`: the same for everybody. One argument less.
:::

::: why
Who will ever read this? You. In half a year, you stand in front of a strange line, and ask: “Who writes something like this, and why?” One command later (21.7), you see: you did, on a Thursday, because of a customer whose printer could not do it otherwise. If you had written “fix”, you would now delete the line.
:::

::: mistakes
- **Writing down *what***: “Changed line 14.” Everybody can see that.
- **Making up for it at the end:** “all changes of this week”.
- **Messages for the boss.** They are for whoever has to understand the code.
:::

## Quick check

{{ask ch21-5}}

## Explain it yourself

{{tell ch21-5}}
