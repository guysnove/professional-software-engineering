---
chapter: 21
lesson: 6
needs:
  - "21.2 main and branches"
---

# Repairing an old version

A cookbook is in the shops. In the workshop, the author is already working on the second edition, with half-finished recipes everywhere. Then a reader calls: in the cake on page 30, it says “500 grams of salt”. She has to correct this at once, in the **old** edition. Nobody wants to wait for the new one, and nobody wants to buy the half-finished one.

## A name for a version

::: rule Three numbers
Version `2.5.1` tells how careful you have to be when updating:

- The **last** one goes up: only repairs.
- The **middle** one: something new, nothing breaks.
- The **first** one: something that worked before does not work any more.
:::

This is called *semantic versioning*. In Git, you attach such a name to a commit as a **tag**. Unlike a branch, a tag does not move: `v1.0.0` is the same photo forever.

{{sim numbers}}

## The cake on page 30

{{fig ch21-release | On main, work goes on. At version 1.0.0, a branch leads off. The repair is made on main first, and then copied to the branch as 1.0.1 | The repair is made on main and then copied to the old version.}}

1. Repair it on `main` **first**, with a test that shows the mistake (17.10).
2. Make a branch from the tag: `git switch -c release/1.0 v1.0.0`
3. Copy only this one commit there: `git cherry-pick -x 5d10e9a`
4. Run the tests, set the tag `v1.0.1`, and deliver.

`cherry-pick` means: pick this one cherry. The half-finished things on `main` stay there. And `-x` notes in the message where the commit came from.

Why `main` first? If you repair only the old version, you will forget it in the new one. In three months, the salt is back.

::: example Do you need this?
For TaskFlow, no. There is **one** version, and it runs on a server. If something is broken, we repair it on `main` and deliver `main`. Branches for old versions are for programs that are installed at the customers’, or for a library on which others build. Do not build it in advance.
:::

::: why
Who decides whether a change is “breaking”? Not the amount of code. A single line that makes a field required can break a hundred programs (15.8). And a rebuilt inside of 10,000 lines may be a repair, if nobody notices anything outside. Look at it with the eyes of those who use it.
:::

::: mistakes
- **Developing new things on the release branch.** It is only for repairs.
- **Moving a tag.** Then `v1.0.0` is something different for two people.
- **Increasing the first number out of pride:** “Version 5!”
:::

## Quick check

{{ask ch21-6}}

## Explain it yourself

{{tell ch21-6}}
