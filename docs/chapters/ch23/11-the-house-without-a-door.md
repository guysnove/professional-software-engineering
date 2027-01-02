---
chapter: 23
lesson: 11
needs:
  - "23.3 the README"
  - "23.5 a program checks the links"
---

# TaskFlow: the house without a door

After 22 chapters, TaskFlow had more than 3,000 lines of tests, a threat model, a plan, and two decision records. And when we wanted to write this lesson, we noticed: there was **no README**. None at all. Whoever opened the folder saw a list of files. We had built a house with 22 rooms, and had not thought of a door, because we already knew the way in.

## What is there now

| File | For whom? |
|---|---|
| `README.md` | Everybody, for the first five minutes |
| `docs/README.md` | The map: all documents, sorted by the four kinds |
| `docs/getting-started.md` | Cleo, on her first day |
| `docs/settings.md` | Whoever runs TaskFlow on a server |
| `docs/architecture.md` | Three pictures, from far to near |
| `docs/proposals`, `docs/incidents` | Us, in a year |
| `CHANGELOG.md` | The users |

Most of these pages fit on one screen.

## And who keeps them true?

{{code taskflow-ch23/TaskFlow.Tests/Architecture/DocumentTests.cs 12-21}}

This test asks the **code** which settings there are, and then looks for each of them on the page. If somebody adds a new one tomorrow and does not explain it, the test turns red and names it. It cannot check whether the explanation is good. But it can check that there is one.

A second test does the same for the addresses of the API, and `tools/links.cs` follows each link.

::: rule Let it turn red when something is missing
You cannot test whether a sentence is **true**. But whether one is **missing**, you can. Begin there.
:::

{{sim doccheck}}

## What we left out

- **No list of all classes.** The editor shows it.
- **No number of tests** in the README. It would be wrong tomorrow.
- **No wiki, and no tool** to install. These are text files.

::: example The best finding of the chapter
It did not come from writing, but from **following** it: the error message that said nothing (23.9), and the 409 lines at the first start (23.4). Whoever writes instructions looks at his own program with the eyes of a stranger for once. Often, it is cheaper to improve the **program** than to explain why it is so strange. The best instructions are the ones that nobody needs.
:::

::: why
Why did nobody miss the README? Because nobody was *new*. The things that we stumble over in the beginning become invisible after a week. So there is a wonderful task for the first day of each new colleague: “Write down everything that you do not understand, and at the end of the week, change the page.” After that, it is too late for a year.
:::

::: mistakes
- **Assigning the documents to “the documentation person”.** Whoever changes the code knows what has changed.
- **Documenting around a bad solution.** First ask whether it can be simpler.
:::

## Quick check

{{ask ch23-11}}

## Explain it yourself

{{tell ch23-11}}
