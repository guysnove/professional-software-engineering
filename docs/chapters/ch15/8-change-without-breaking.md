---
chapter: 15
lesson: 8
needs:
  - "15.1 they rely on everything"
  - "14.10 add, fill, move, remove"
---

# Change without breaking

A bus line gets a new stop. Nobody is angry. The old stops are still there. Another line loses a stop, and the next morning, forty people stand in the rain. Both were “a small change in the schedule”. What matters is whether something that people relied on is missing.

## Adding is harmless, taking away is not

::: rule Breaking change
A change is **breaking** if a program that worked yesterday no longer works today, although nobody has touched it.
:::

| Harmless | Breaking |
|---|---|
| A new address | Removing or renaming an address |
| A new field in an answer | Removing or renaming a field |
| A new **optional** parameter | A new **required** parameter |
| Accepting more than before | Another type: a text becomes a list |
| | Another order, another usual value, another status |

The last line on the right is the sneaky one. All names are the same, and the meaning is different.

{{sim breaking}}

## If it must be

A book has one field `author`, and now you need several authors. This is breaking. So there are two versions, side by side:

{{code 15/Versions/Program.cs 7-17}}

{{output versions}}

There is *one* book in the store and two shapes for it. Old programs ask for `/v1`, and new ones for `/v2`. Then it goes like in lesson 14.10: both exist, the programs move one by one, and after an announced date, the old version ends.

Most people write the version into the address. You see it at once, and you can try it out in a browser.

::: example Be a tolerant reader
You *use* the API of somebody else. Tomorrow, he adds a field `color`. Your program must not stop because of it.

Read the fields that you need, and ignore the others. Then harmless changes are really harmless. (`System.Text.Json` does this by itself.)
:::

::: why
Why not make a new version with each release? Because each old version must be cared for: tests, repairs, questions. Two are a burden, and five are a disaster. So avoid it as long as adding is enough. Did you need several authors? You could have added `authors` **next to** `author`. Then nothing would have broken.
:::

::: mistakes
- **“We will tell everybody.”** You do not know everybody.
- **A new version without an end for the old one.** Then it stays forever.
- **Changing a meaning quietly:** `due` contained the last day, and now it contains the day after.
:::

## Quick check

{{ask ch15-8}}

## Explain it yourself

{{tell ch15-8}}
