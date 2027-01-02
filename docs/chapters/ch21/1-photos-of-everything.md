---
chapter: 21
lesson: 1
needs:
  - "C# 9 Git"
---

# Photos of everything

A photographer visits a construction site each evening and takes a photo of everything. On the back, he writes: who was there, what was done, and which photo was the one before. If somebody asks in two years why there is a wall, you go back photo by photo until the wall is gone. On the back of the next one, you find the answer.

## What a commit is

::: rule Commit
A **commit** is a photo of **all** files, with a message, an author, a date, and a reference to the commit **before**. So they form a chain.
:::

Each one has a name, an *id*, such as `93b0682`. It is calculated from the content, and also from the id of the commit before. So nobody can secretly change an old photo: all names after it would change, too.

## A branch is a sticky note

You may imagine a branch as a copy of the whole project. It is much less: a **sticky note** on a commit. If you take a new photo, the note moves along.

{{fig ch21-branch | A chain of three commits. Two notes, main and feature/discount, are attached to different commits | Branches are notes on commits. A new one costs nothing.}}

So you can make one for each small change, and throw it away afterward. `HEAD` means: “You are here.”

## Four places

| Place | What is there | How it gets there |
|---|---|---|
| Your folder | The files that you are editing | You type |
| The stage | What should be on the next photo | `git add` |
| Your repository | All photos, on your computer | `git commit` |
| The common one (`origin`) | What all others can see | `git push` |

`git fetch` brings the photos of others to you, without changing your files. `git pull` is `fetch`, and then combines them with yours.

{{sim places}}

::: example Undo, without panic
| What has happened | What helps |
|---|---|
| I want to throw away my changes to a file | `git restore invoice.cs` |
| The last message has a typing mistake (not pushed yet) | `git commit --amend` |
| A commit was wrong, and **others have it already** | `git revert 93b0682`: a new commit that takes the old one back |
| I have lost something | `git reflog`: Git remembers for weeks where you have been |
:::

::: why
Why whole photos, and not only what has changed? Because then each version is complete by itself. You can jump to any one, at once, without first adding up a thousand changes. Git stores equal files only once, so it hardly needs more space. What you see as a “difference” is calculated by Git when you ask for it.
:::

::: mistakes
- **Committing once a day, everything together.** One photo for one step.
- **`git add .` without looking.** First `git status`, and then `git diff --staged`.
- **Believing that `commit` has sent it.** Only `push` does.
:::

## Quick check

{{ask ch21-1}}

## Explain it yourself

{{tell ch21-1}}
