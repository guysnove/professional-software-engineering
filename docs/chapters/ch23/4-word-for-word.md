---
chapter: 23
lesson: 4
needs:
  - "23.2 instructions"
---

# Word for word

A father asks his children to write down how to make a sandwich with jam. Then he does **exactly** what it says. “Put the jam on the bread.” He puts the closed jar on the loaf. The children scream with laughter. And then they write: “Open the jar.”

## Be the father

::: rule Somebody has really done it
Instructions are finished when somebody has followed them **word for word**, on a computer on which nothing was prepared.
:::

On your own computer, everything has been installed for two years. So you do not see what is missing. An empty folder helps, a fresh virtual machine is better, and the best one is a new colleague. She has something that you have lost forever: she does not know it yet.

## What belongs in each step

| | Instead of | Better |
|---|---|---|
| What you need | “Install .NET” | “.NET SDK 10. Check it with `dotnet --version`” |
| The command | “Run the tests” | The whole line, ready to copy |
| **What you should see** | (nothing) | “The last line begins with `Passed!`” |
| If not | (nothing) | The three things that often go wrong, and what helps |

The third row is almost always missing. Without it, somebody goes on, although it went wrong already in step 2, and despairs in step 6.

{{sim jam}}

## We did it ourselves

For TaskFlow, we wrote `docs/getting-started.md`, and then followed it, in an empty folder. What we found:

- “Wait for the line `Now listening on`.” We waited. There was a lot of text running past. The line was number **409**, because the first time, the database is being created. Now the page says so.
- `dotnet ef` does not belong to the SDK. Whoever does not know this sees only “not found”. Now it is in the table of things that go wrong.
- On Linux, one step needs PowerShell. Who would have thought so?

None of this was *wrong* before. It was missing.

::: example And the date
At the top of the page, it says: “Somebody has gone through this page word for word, on January 2, 2027, with Linux.” This is more honest than “tested”. In two years, whoever reads it can judge for himself how much he wants to believe it. And whoever uses Windows knows that he may be the first.
:::

::: why
Could a program not do this each night? Partly. Our automatic build runs the same commands on a fresh computer with each change: building, testing. If they stop working, we notice it on the same day. What it does not notice is whether the **text** can be understood. For this, you need a human being who does not know it yet, and who dares to say: “I am stuck here.”
:::

::: mistakes
- **“Simply”, “just”, “obviously”.** Whoever is stuck now also feels stupid.
- **Pictures of the screen for each step.** They are out of date after the next update.
- **Answering the question of the new colleague**, and not changing the page.
:::

## Quick check

{{ask ch23-4}}

## Explain it yourself

{{tell ch23-4}}
