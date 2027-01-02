---
chapter: 29
lesson: 4
needs:
  - "29.2 the trace ID"
  - "28.1 several programs"
---

# The way of one request

Your package should have come on Tuesday. On the website of the delivery service, you enter its number, and see: picked up on Monday at 9. Warehouse in the north, 11 to 11:20. Warehouse in the south, from Monday evening to **Thursday morning**. Now you know where it was lying. No single warehouse could have told you this.

## One number for the whole way

::: rule Trace
A **trace** is the story of one request through all programs. It is made of **spans**: pieces of work with a beginning, a duration, and a “parent” that started them.
:::

An order in a shop takes 328 milliseconds. Here are its spans, drawn as a *waterfall*:

{{output waterfall}}

You see it at first glance: the shop itself is fast. Almost all the time is at the bottom, in the query of the warehouse. Without this picture, two teams would have argued for a week.

{{sim waterfall29}}

## How does the warehouse know the number?

The shop sends it along, in a line of the request, next to the address and the other headers:

```text
traceparent: 00-38e221b693b79c3440a8aeac705f2473-81e7847834e9edeb-01
```

The long number is the trace. The short one is the span that is asking. The warehouse begins its own span with the same long number, and writes it on each line of its log. This header is a common standard. So it also works if one program is written in C#, and the other one in Java. In .NET, `HttpClient` and ASP.NET Core do it by themselves.

## Who collects it?

Each program sends its spans to a **collector**, and a page draws the picture. So that you are not tied to one company, there is a common language for all three signals: **OpenTelemetry**. Your program speaks it, and where the signals go is a setting.

::: example Does TaskFlow need this?
It is a single program. A trace would have one or two bars. So we have not put spans of our own everywhere. But the connection is there: if somebody enters the address of a collector, the numbers and traces go there. We tried it with a small program that plays the collector: each five seconds, a package with our numbers arrived. Without an address, nothing is sent. This is a good measure: prepare the plug, but do not buy the lamp yet.
:::

::: why
Is it not enough to have the trace ID in the logs? You could put the picture together from them by hand! You could, yes, for two programs. With ten, and with requests that run at the same time, you need the relation “who has started whom”, and exact times. The logs do not have them. But both belong together: in the waterfall, you find the slow bar, and with the same number, the lines in the log that say why.
:::

::: mistakes
- **A program in the middle does not pass the number on.** Then the trace is broken in two there.
- **A span for each tiny method.** You no longer see the forest.
- **Keeping every trace.** With many requests, a part of them is enough, but all those with errors.
:::

## Quick check

{{ask ch29-4}}

## Explain it yourself

{{tell ch29-4}}
