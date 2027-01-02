---
chapter: 18
lesson: 10
needs:
  - "18.7 a real browser"
---

# What the browser really saw

The test with the browser was green at the first try. Dana had registered, added a task, and the link to it was there. Done? We had told the browser to take a picture at the end. So we looked at it, out of curiosity more than anything.

## Green, and ugly

The page was there. But there were no colors, no layout, no buttons, only black text on white, like a page from 1993. Not a single style had arrived. And the test was content, because the link *was* there.

{{sim picture}}

Nobody had asked about the styles. A person would have said at once: “This is broken.”

::: rule Look at it once
A test sees only what you ask. So look **yourself** at what the browser saw, at least when you write the test. Then turn what bothered you into a question.
:::

## The cause

It was line 17 from lesson 2. In “Development”, ASP.NET Core finds the styles in the folders of the project. In each other environment, it expects that the app has been *published*, and everything lies in its place. Our tests now run as “Testing”. So the styles were missing.

One line repairs it: `builder.UseStaticWebAssets()`. The middle tests had not noticed anything. They do not load any styles.

## Now the test asks

{{code taskflow-ch18/TaskFlow.Tests/EndToEnd/NewTaskInABrowserTests.cs 37-39}}

Whenever something does not arrive, the test remembers it. At the end, the list must be empty. We took the line with the repair out again, and the test was red: “404 …/bootstrap.min.css”. Now we know that it sees it.

And it found something else. In the code that comes with this book, the styles of *Bootstrap* had been forgotten. Everybody who had started TaskFlow from our folders saw the page from 1993. The test was red, we looked, and now they are there, in all versions.

::: example Two kinds of looking
| A person who looks | An automatic test |
|---|---|
| Sees what nobody has thought of | Sees only what was asked |
| Gets tired after the third time | Looks just as carefully the thousandth time |
| Once, when something is new | Each day, forever |

You need both. The person finds the question, and the test asks it from then on.
:::

::: why
Could we not simply compare the whole picture with an older one? There are tools for this. But each new font, each other browser and each date on the page makes the picture different. It is worthwhile for a few pages on which the look is the product. For TaskFlow, “all styles have arrived” is enough.
:::

::: mistakes
- **Believing in “green” without ever having looked.**
- **Changing the environment of the tests and not thinking of the consequences.** It is a decision. Write down why (16.10, 11.6).
:::

## Quick check

{{ask ch18-10}}

## Explain it yourself

{{tell ch18-10}}
