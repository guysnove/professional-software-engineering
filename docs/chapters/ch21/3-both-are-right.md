---
chapter: 21
lesson: 3
needs:
  - "21.2 a branch for each change"
---

# Both are right

Two friends plan a party, each with a copy of the same list. She changes “drinks: juice” to “drinks: juice and lemonade”. He changes “place: garden” to “place: garage”. Combining the two lists is child’s play. But if both have changed the line with the drinks, no machine can do it. Somebody has to ask: what do we want?

## Three versions

Git looks at **three** versions: how it was before, what the one has made of it, and what the other has made of it.

{{code 21/Merge/Program.cs 1-22}}

{{output merge}}

::: rule Conflict
If only **one** has changed a place, Git takes this version. If **both** have changed the same place, each in a different way, this is a **conflict**. Then a person must decide.
:::

In the last line of `Combine` lies the whole secret. A conflict is no error. It is a question.

{{sim combine}}

## What it looks like

Ana has added a discount, and it is in `main` already. Ben has made the tax adjustable, and now brings `main` into his branch:

```text
> git merge origin/main
CONFLICT (content): Merge conflict in invoice.txt
Automatic merge failed; fix conflicts and then commit the result.
```

Git has written both versions into the file:

```text
Items:     100
<<<<<<< HEAD
Tax:       from the settings
Total:     Items + Tax
=======
Discount:  10 percent
Tax:       20 percent
Total:     Items - Discount + Tax
>>>>>>> origin/main
```

Above: Ben’s own version. Below: the one that is coming in. Which one is right? **Neither.** Each one is right about its own change. Together:

```text
Items:     100
Discount:  10 percent
Tax:       from the settings
Total:     Items - Discount + Tax
```

Then: remove the marks, build, **run all tests**, `git add`, `git commit`. And if you get lost: `git merge --abort`, and everything is as it was before.

::: example No conflict, and still wrong
Ana renames the method `Total` to `Sum`. At the same time, Ben writes a new class that calls `Total`. Different files, no conflict, Git is content. And the program does not compile any more. So after each merge: build and test. Git compares lines. It does not understand them.
:::

::: why
How do you get fewer conflicts? Small changes, often brought together. Small files, in which not everybody works at the same place. Talking: “I am working on the invoice today.” And never change the formatting *and* the content together. If a tool formats everything in the same way from the beginning (7.9), nobody argues about spaces.
:::

::: mistakes
- **“Accept all of mine”**, so that it goes away. You have just deleted the work of somebody else.
- **Leaving a mark behind.** Search for `<<<<<<<` before you commit.
- **Solving it alone, although you do not understand the other change.** Ask the one who wrote it.
:::

## Quick check

{{ask ch21-3}}

## Explain it yourself

{{tell ch21-3}}
