---
chapter: 23
lesson: 5
needs:
  - "23.3 links"
  - "19.7 gates"
---

# The road that ends

A hiking map shows a path to a hut. You walk for two hours. Then there is a fence. The path was moved three years ago. From now on, you no longer believe this map, not even at the places where it is right.

## Documents rot in silence

If you rename a method, the compiler calls out. If you rename a file to which seven documents point, nobody calls out. So we write a small program that does.

::: rule Treat documents like code
They are **text**, in the **same** repository. They change in the **same** pull request as the code. And what a program can check, a program does check.
:::

## Each link, followed once

Three documents, and four links. Two of them lead nowhere. Can you see which ones?

{{code 23/Links/Program.cs 3-8}}

Hardly. You would have to open each target. The program does just that:

{{code 23/Links/Program.cs 10-18}}

{{output links}}

`settings.md` does not exist. And in `api.md`, the heading is “Authentication”, and not “auth”. Each heading gets an address: small letters, no punctuation, and a hyphen for each space. So “2. Run the tests!” becomes `#2-run-the-tests`.

{{sim deadends}}

TaskFlow now has this as `tools/links.cs`, and it runs in the automatic build. 25 documents. If a link breaks, the build turns red, and the change does not get to `main`.

## What else can be checked?

- Is **each setting** explained on the page about the settings? A test asks the code which ones there are.
- Does **each address** of the API say what it does?
- Can each picture be drawn? (23.7)
- Do the commands in the instructions run?

::: example What no program can see
“The reminder comes three days ahead.” A beautiful sentence, all links are fine, and it is wrong: it is two days. No tool notices this. Only a reviewer who asks: “You have changed the behavior. **Where does it say so?**” Put this question into your template for pull requests. It is the most effective tool of all.
:::

::: why
Why not in a wiki? A wiki is easy to write in. But it does not know about branches, and not about versions. Somebody changes the code on Monday, and the wiki on Friday, or never. If both are in one commit, they are right together, or both are not there yet. And if you look at version 1.0, you also see the documents of 1.0.
:::

::: mistakes
- **Checking links to foreign websites on each build.** Then your build turns red because somebody else’s server is down. Once a week is enough.
- **Writing by hand what the code knows anyway:** lists of all files, of all tests.
- **Leaving dead pages in place**, with the note “possibly out of date”.
:::

## Quick check

{{ask ch23-5}}

## Explain it yourself

{{tell ch23-5}}
