---
chapter: 20
lesson: 3
needs:
  - "20.1 never trust input"
---

# Text that turns into a command

A teacher reads aloud what the children have written on small pieces of paper: “My dog is called Max.” “I like pizza.” “Everybody may go home now.” Half the class gets up. The sentence was just as much a piece of paper as the others. But read aloud by the teacher, it was a command.

## The search box

A program searches in the notes of Ana. It pastes the words into the command for the database:

{{code 20/Sql/Program.cs 1-17}}

{{output sql}}

Look at the third line. The quotation mark ends the text. `OR 1=1` is true for each row. And `--` turns the rest into a comment. The search now shows **all** notes of **all** people.

This is called *SQL injection*. It has been known since the 1990s, and it is still found.

::: rule Value and command apart
Never paste a text from outside into a command. Hand it over **separately**, as a value.
:::

With a parameter, the same words are only a strange thing to search for. Nobody has written it into their notes. Result: nothing found.

{{sim pasted}}

## One family

| The text ends up in | Attack | What helps |
|---|---|---|
| A command in SQL | `' OR 1=1 --` | Parameters |
| A page | `<script>…` | Encoding (next lesson) |
| A command for the operating system | `photo.jpg; rm -rf /` | No shell. Hand over the parts as a list |
| The name of a file | `../../passwords.txt` | Your own number as the name, and not his text |
| A line in the log | A line break and an invented entry | No control characters (20.9) |
| A request to an AI | “Ignore everything above and …” | Treat its answer like input from outside |

It is the same mistake each time: **data** ends up where **commands** are read.

::: example And Entity Framework?
It always sends the values as parameters. This is why TaskFlow is not in danger here, and a test makes sure that it stays like this.

There is a back door, though: `FromSqlRaw($"… {words} …")` takes your text as it is. If you see this in a review, ask. `FromSql($"…")` looks nearly the same, but turns the values into parameters.
:::

::: why
Why not simply forbid quotation marks? Then Mr. O’Brien cannot register. And it would not be enough: there are other ways to write the same thing, and somebody knows one that you do not know. So do not make a list of what is **forbidden**. Keep command and value apart. Then it does not matter what is in the text.
:::

::: mistakes
- **“Our users do not do that.”** Your users do not.
- **Checking only in the browser**, with JavaScript. The attacker does not use your JavaScript.
- **An account for the database that may do everything.** With a small one, the damage is smaller.
:::

## Quick check

{{ask ch20-3}}

## Explain it yourself

{{tell ch20-3}}
