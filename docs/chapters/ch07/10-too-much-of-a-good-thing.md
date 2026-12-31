---
chapter: 7
lesson: 10
needs:
  - "7.4 which repetition is harmful"
  - "1.1 the right amount of engineering"
---

# Too much of a good thing

After reading a chapter like this one, some people go home and build a factory that builds writers that write sections, for a summary with two sections. Each part has a beautiful name. To find out what the e-mail looks like, you have to open ten files. This is not clean either.

## Ten types for two sections

This is an invented example, but many developers have met something like it:

```csharp
interface ISection { }
interface ISectionFactory { }
interface ILineFormatter { }
abstract class SectionBase : ISection { }
class OverdueSection : SectionBase { }
class DueSoonSection : SectionBase { }
class OverdueLineFormatter : ILineFormatter { }
class DueSoonLineFormatter : ILineFormatter { }
class SectionFactory : ISectionFactory { }
class SummaryComposer { }
```

::: rule Abstraction must earn its place
An abstraction, such as an interface or a base class, should **hide** something difficult. If the reader has more to understand with it than without it, leave it out.
:::

Sandi Metz, who teaches object-oriented design, warns that repetition is much cheaper than the wrong abstraction. Code with a small repetition is easy to understand. Code that was bent to fit a wrong pattern is not.

{{sim balance}}

## Signs that it is too much

- An interface with a single class behind it, and nobody can say who would ever exchange it.
- You open five files to follow one simple thing.
- The shared method gets one more parameter for each caller.
- Names such as `Manager`, `Processor`, `Base`.
- “We may need this one day.”

For the last one, there is a famous short answer: **YAGNI**, “you aren’t gonna need it”. Build what you need today. Keep it clean. If a second case really comes, you change it then, and your tests make it safe.

::: example Answer to a colleague
“Let us add an `ISummaryFormatterFactory`, in case we need other formats later.”

Ask kindly: “Which format is planned?” If the answer is “HTML, next month”, then think about it together. If the answer is “perhaps one day”, leave it. The clean version is a pure function with 60 lines. It will be easy to change.
:::

## Both ends hurt

| | Too little | About right | Too much |
|---|---|---|---|
| **Methods** | One with 73 lines | A handful with good names | A class for each line of text |
| **Names** | `l`, `b`, `s` | `jobs`, `includeDone` | `jobCollectionForSummaryWriting` |
| **Repetition** | A rule in two places | One place for each rule | A framework for one rule |
| **Comments** | None, or wrong ones | The reasons | One for each line |

::: why
How do you find the middle? There is no formula. Two questions help. Would a new colleague understand it faster with this, or without it? And which *real* change becomes easier through it? If you cannot name the change, wait. A good review by somebody who tells you the truth is worth more than any rule.
:::

::: mistakes
- **Showing how much you know.** The best praise is: “Oh, that is simple.”
- **Abstraction after one example.** You do not know yet what is common.
- **Taking “keep it simple” as an excuse for 73 lines.** Simple does not mean careless.
:::

## Quick check

{{ask ch7-10}}

## Explain it yourself

{{tell ch7-10}}
