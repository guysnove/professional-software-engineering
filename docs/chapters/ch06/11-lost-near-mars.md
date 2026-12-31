---
chapter: 6
lesson: 11
needs:
  - "6.10 a requirement needs a test"
---

# Case study: lost near Mars

On September 23, 1999, a spacecraft called Mars Climate Orbiter reached Mars after a journey of nine months. It started its engine to slow down, and flew behind the planet as planned. The people on Earth waited for its signal. It never came back. The cause had been described correctly in a document, long before the start.

## What happened

On its way, the spacecraft used small engines now and then to keep itself steady. Each time, it was pushed a tiny bit off its path. A program on Earth calculated how strong each push was, and wrote the numbers into a file. Another program read this file and calculated the path.

A document described the file. It said: the numbers are in **newton-seconds**, the metric unit. The first program wrote them in **pound-force seconds**, a unit that is used in the United States. The second program trusted the document.

One pound-force is about 4.45 newtons. So each push was in truth 4.45 times as strong as the second program believed.

{{sim orbiter}}

Each mistake was tiny. But they added up for months. The spacecraft should have passed about 226 kilometers above Mars. Calculations afterwards said about 57 kilometers. The people had expected it to survive down to about 80.

## The requirement was right

This is the remarkable part. The requirement existed. It was written down, clear and correct. Nobody had checked that the program followed it.

::: idea A promise that nobody checks is a hope
A requirement needs a test. Here, one comparison would have been enough: a push whose strength is known, and the number in the file.
:::

The official report also found other things. The program had not been tested as completely as planned. And some people had noticed that the numbers did not quite fit. They mentioned it in talks and e-mails, but the question was not followed up in the official way.

::: example Let the type carry the unit
A `double` does not know its unit. A type of your own can. Here, there is only one way in for pounds, and it says so:

{{code 06/Units/Program.cs 11-16}}

{{code 06/Units/Program.cs 1-9}}

{{output units}}

The same three pushes, and a result that is 4.45 times as large.
:::

## Your program has units too

You may not work on spacecraft. But look at this line: `Transfer(500, "2027-03-04")`. 500 what? Dollars, cents, euros? And is that March 4 or April 3?

Common candidates: money, time zones, dates, kilograms and pounds, percent (0.2 or 20), kilobytes and kibibytes. Wherever a number crosses from one program to another, write the unit into the name, the type and the document.

::: why
Why did nobody fix it when the first numbers looked strange? Because a doubt that is mentioned in passing belongs to nobody. If it is written on the list of open questions, with a name next to it, somebody has to answer it. That is what the table of questions in lesson 9 is for.
:::

::: mistakes
- **“It is in the document, so it is done.”** Written is not the same as checked.
- **A number without a unit** in a file, a message or the name of a parameter.
- **A strange feeling that you mention once.** Write it on the list.
:::

## Quick check

{{ask ch6-11}}

## Explain it yourself

{{tell ch6-11}}

## Sources

- Mars Climate Orbiter Mishap Investigation Board, [Phase I Report](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf), November 10, 1999.
- NASA, [Lost in Translation](https://sma.nasa.gov/docs/default-source/safety-messages/safetymessage-2009-08-01-themarsclimateorbitermishap.pdf), System Failure Case Studies, August 2009.
