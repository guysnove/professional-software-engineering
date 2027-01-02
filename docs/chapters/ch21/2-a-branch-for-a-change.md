---
chapter: 21
lesson: 2
needs:
  - "21.1 a branch is a note"
  - "19.7 gates"
---

# A branch for each change

In a large kitchen, nobody tries out a new sauce in the pot from which the guests are being served. You take a small pan, try it, let somebody taste it, and if it is good, it goes into the pot. The pot itself can be served at any time.

## The simplest agreement that works

::: rule One branch, one change
`main` is always fit to be delivered. Each change is made on a **branch of its own**, is checked and read there, and comes back after a **short** time.
:::

1. `git switch main`, `git pull`: begin with the newest state.
2. `git switch -c feature/discount`: a new branch, with a name that says what it is about.
3. Small commits. Push early, also if it is not finished.
4. Open a *pull request*: “Please take this into `main`.” The automatic checks run, and somebody reads it.
5. Merge, and delete the branch.

This is known as *GitHub Flow*. There are heavier models with more branches, for programs of which several versions are out in the world. And there are teams that put everything into `main` each day, and hide unfinished things behind a switch (*feature flag*) in the settings. All have one thing in common that helps: **short-lived branches**.

## Why short?

While you are working on your branch, `main` goes on. The two drift apart. After two days, it is a crack. After two months, a canyon.

{{sim drift21}}

## Three ways to merge

| Button on GitHub | What is in the history afterward |
|---|---|
| Merge commit | All commits of the branch, and one that joins them |
| **Squash and merge** | A single commit for the whole change |
| Rebase and merge | All commits, in a straight line |

TaskFlow takes the second one: one change, one commit. Easy to read, and easy to take back.

::: example A large change in small pieces
“But my change takes three weeks!” Then divide it. First a new class that nobody uses yet: merge. Then a second one. Then the switch to the new one, and at the end, throw away the old one. You know these steps from Chapters 9 and 14. Each piece is finished in itself, and `main` can be delivered at any time.
:::

::: why
Why not simply work on `main`, if you are alone? You can. But even alone, a branch is useful: the automatic checks run before something lands in `main`. If an idea does not work out, you throw the branch away. And if a customer calls with something urgent, `main` is clean, and you can begin at once.
:::

::: mistakes
- **A branch for “various things”.** Nobody can review it, and nobody can take back only a part of it.
- **Keeping it secret until it is perfect.** Others may have a tip for you on the second day.
- **Names such as `test2` or `ana-new`.**
:::

## Quick check

{{ask ch21-2}}

## Explain it yourself

{{tell ch21-2}}
