---
chapter: 12
lesson: 4
needs:
  - "12.3 the dependency rule"
  - "10.5 adapter"
---

# A small library

Before we touch TaskFlow with its 3,000 lines, we build something tiny. A library lends books for 21 days. Each book exists once. Who has an overdue book gets no new one. The whole program has less than 60 lines, and all four layers are in it.

## From the inside to the outside

**The domain** says what a loan is. It knows its own rules, and nothing else in the world:

{{code 12/Library/Program.cs 13-28}}

**The application** says what the library *does*. It also says what it needs:

{{code 12/Library/Program.cs 30-48}}

::: rule Port and adapter
A **port** is an interface that belongs to the inside and says what it needs, in its own words. An **adapter** sits outside and connects a port with a real technology.
:::

**The infrastructure** has an adapter. This one keeps the loans in memory:

{{code 12/Library/Program.cs 50-56}}

**The outside** chooses the adapter and asks the questions:

{{code 12/Library/Program.cs 1-11}}

{{output library}}

## What you can exchange

| Adapter for `ILoans` | Good for |
|---|---|
| A list in memory | Tests, and trying things out |
| A file | A small tool on one computer |
| A database | The real library |
| One that throws exceptions | Testing what happens when storing fails |

`LendBook` and `Loan` stay the same, letter for letter.

{{sim sockets12}}

## Two kinds of adapters

- **On the left:** what *starts* something. A page, a request from an app, a timer, and also a test.
- **On the right:** what is *used*. A database, the mail, the clock.

For the use case, a test and a page look the same. This is the idea of Alistair Cockburn, who called it *hexagonal architecture* or *ports and adapters* in 2005. Robert Martin wrote about *clean architecture* in 2012. The pictures differ. The rule is the same: the names point to the inside.

::: example The clock is outside too
`Run(book, member, today)` gets the date handed in. Did you notice? This is why the example can jump from March 1 to March 31. With `DateTime.Now` inside, you would have to wait for a month to see the last line of the output.
:::

::: why
Two rules, two places. “A loan is overdue after its last day” concerns *one* loan, so it stands in `Loan`. “Who has an overdue book gets no new one” concerns *several* loans, so it stands in the use case. Ask how many things a rule must know about, and you will know where it lives.
:::

::: mistakes
- **A port that tells how it is done:** `RunSql(string query)`. Then the next adapter must speak SQL as well.
- **A port that gives back database things.** The inside would know the database again, through the back door.
- **One huge port for everything.** Three questions, three methods.
:::

## Quick check

{{ask ch12-4}}

## Explain it yourself

{{tell ch12-4}}
