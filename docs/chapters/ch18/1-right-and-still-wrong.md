---
chapter: 18
lesson: 1
needs:
  - "17.2 many small, a few large"
---

# Each part is right, and it is still wrong

Two teams dig a tunnel through a mountain, one from each side. Both measure carefully, and both dig perfectly straight. In the middle, they miss each other by three meters. Which team made the mistake? Perhaps none. It was *between* them.

## Two doors, two habits

A task can come in through a form, or through the API. In both cases, the notes are empty:

{{code 18/TwoDoors/Program.cs 1-13}}

{{output twodoors}}

The form turns an empty field into `null`. The JSON reader keeps the empty text. Each of the two has good reasons, and each is tested. Only whoever counts “tasks with notes” later gets a wrong number.

This is not invented. It was like this in TaskFlow, until this chapter.

::: rule Integration test
An **integration test** lets several **real** parts work together, and looks at whether they fit. It finds the mistakes that live in the gaps.
:::

{{sim tunnel}}

## What lives in the gaps

| Gap | A typical mistake |
|---|---|
| Between the browser and the program | The form calls the field `DueDate`, and the class calls it `Due` |
| In the container | Somebody forgot to register a service |
| On the way through the middleware | A page can be reached without signing in |
| Between the program and the database | A migration is missing, or a query cannot be translated |
| Between two doors | The same input is stored differently |

No small test can see any of this, no matter how many you write.

::: example What does it cost?
A small test takes a few milliseconds and says: this rule. A large one takes perhaps a third of a second, and says: somewhere on this way. So do not repeat all cases of a rule in large tests. Check *once* that the rule is asked at all. The cases belong to the small ones.
:::

::: why
How many of each should you have? That depends on where your mistakes live. A program that calculates prices consists of rules: many small tests. A program that mostly takes data and stores it consists of gaps: here, more middle ones are right. TaskFlow has both. So do not argue about the shape of the pyramid. Look at the mistakes of the last months, and ask which test would have found them.
:::

::: mistakes
- **“All parts are tested, so the whole is tested.”** Ask the tunnel builders.
- **Testing each rule through the web page.** Slow, and if it is red, you search for a long time.
:::

## Quick check

{{ask ch18-1}}

## Explain it yourself

{{tell ch18-1}}
