---
chapter: 24
lesson: 4
needs:
  - "24.3 the first red one stops the rest"
  - "21.1 revert"
---

# Red. What now?

The light in the cellar does not work. You can replace all the bulbs, call the electrician, and doubt your own mind. Or you go along the wire: is there power at the fuse? At the switch? At the lamp? The first place at which there is none is the interesting one.

## Four steps

::: rule The first red one, its end, on your computer
1. Find the **first** red step. What comes after it was skipped, or failed because of it.
2. Read the **end** of its text. There is the reason.
3. Repeat **this one command** on your own computer.
4. Repair it. If it takes longer than a quarter of an hour: `git revert`, and then in peace.
:::

With the program `gh`, you get the interesting part right away:

```text
> gh run view --log-failed

warning as error CA1305: The behavior of 'int.Parse(string)' could vary
based on the current user's locale settings.
```

Four hundred lines of text, and two of them matter.

{{sim readlog}}

## Why step 4?

While `main` is red, nobody can deliver. And whoever fetches it now builds on something broken, and looks for the mistake in his own change. So `main` has to be green again quickly. Taking a change back is no defeat. It is still there, and you can bring it again tomorrow.

## Green here, red there

The most annoying case: it works on your computer, and not on the server. Then something is different that you cannot see:

| Different | How you notice it |
|---|---|
| The language of the computer | `2,5` and `2.5`. You know it from the very first chapter |
| The time zone | A test fails only in the evening |
| Large and small letters in file names | Windows finds `Logo.png` under `logo.png`. Linux does not |
| The order of files | On your computer, they came sorted, by accident |
| Something that **only you** have | A tool, a file that is not in Git |

The last one is the most common. And it is good news: the server has found out what your new colleague would have stumbled over.

It also happens the other way around. While we were writing this chapter, the build of this book turned red. First red step: the check of the texts. End of its text: “can’t decode byte 0x8b”. The reason: a tool that we had just downloaded was lying in the folder, and had slipped into the commit. We took it out. So Chapter 23 reached you a little later, but the broken state did not reach you at all.

::: example “Who was it?”
In some teams, there is a red lamp, and whoever made it red has to bring cake. This is funny for a month. Then people begin to push in the evening, so that nobody notices. A red build is not a crime. It is the machine doing its job: it has found something **before** the users did. Cake is all right anyway.
:::

::: why
Why read the *end* first? A program that fails usually stops right after it. So the reason is near the end. Above it is everything that went well. With compilers, it is the other way around, though: there, look at the **first** error. One missing bracket can lead to 50 others, and if you repair it, they are all gone.
:::

::: mistakes
- **Starting it again without reading.**
- **Repairing the last step**, although the first one was red.
- **Trying things out by pushing** ten times: “maybe now”, “and now?”.
:::

## Quick check

{{ask ch24-4}}

## Explain it yourself

{{tell ch24-4}}
