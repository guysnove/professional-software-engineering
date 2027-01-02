---
chapter: 15
lesson: 6
needs:
  - "14.4 the order of an index"
  - "10.7 let the database filter"
---

# Page by page

“Give me all books.” In a small library, somebody puts eight books on the table. In a large one, a truck arrives. Both did what you asked. The mistake is in the question, and in the fact that nobody had set a limit while the library was still small.

## Always with a limit

An address that gives back *everything* works wonderfully with eight rows. With eight million, it brings down the server, and the phone that wanted to show ten of them.

::: rule Page by page
Give back long lists in **pages**, with an upper limit for the size. Say how many there are in total and where the next page is.
:::

```text
GET /api/tasks?done=false&page=2&pageSize=20

X-Total-Count: 57
Link: </api/tasks?done=false&page=3&pageSize=20>; rel="next"
```

With the line `Link`, a program does not even have to calculate. It follows `next` until there is none.

## Two ways to turn the page

What if something is added between page 1 and page 2?

{{code 15/Pages/Program.cs 1-11}}

{{output pages}}

Book 8 comes twice. And if one had been deleted instead, another one would have been skipped.

| | “Page 2” | “After number 8” |
|---|---|---|
| If something changes meanwhile | Doubles and gaps | Right |
| Far back | Slow. The database counts past all before | As quick as at the front |
| Jump to page 50 | Yes | No |
| Good for | Lists that change slowly | News, logs, very long lists |

{{sim turnpage}}

## The order must be unique

Three tasks are due on the same day. Who comes first? If you sort only by date, the database may decide differently each time. Then one task stands on page 1 and also on page 2, and another one on neither. So the order always ends with something unique: *by date, and then by number*.

::: example TaskFlow and the old programs
`GET /api/tasks` has given back *all* tasks since the first book, and programs rely on it. So we could not simply switch to 20.

The pages are **optional**. Without parameters, the answer is the same as before. This is why the total stands in a header and not in the body: the body is still a plain list.

Had we thought of it on the first day, it would be simpler today.
:::

::: why
Why an upper limit, if the program says itself how many it wants? Because somebody writes `pageSize=1000000`, and then you have the truck again. TaskFlow takes 100 at most, and answers 400 above that, with a sentence that says why.
:::

::: mistakes
- **Loading everything and cutting in C#.** The truck has come, only inside the house.
- **Sorting by each field that is sent.** Allow the few for which you have an index.
- **Changing the usual size later.** This breaks programs too.
:::

## Quick check

{{ask ch15-6}}

## Explain it yourself

{{tell ch15-6}}
