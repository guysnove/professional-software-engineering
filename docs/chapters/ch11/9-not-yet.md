---
chapter: 11
lesson: 9
needs:
  - "10.10 a pattern must earn its place"
  - "1.5 trade-off"
---

# Not yet

A couple without children builds a house with seven bedrooms, a doctor’s room, and a garage for three cars. One never knows! For thirty years, they heat all of it and clean all of it. Then they move into an apartment. They had been prepared for everything, except for what came.

## The list

Each design costs something and gives something. So “it depends” is an honest answer, if you can say **on what**. This list helps:

| What may change in TaskFlow? | How likely? | Who hides it? |
|---|---|---|
| A new channel for messages | Somebody has asked | `INotificationChannel` |
| Another mail library | Likely | `IEmailSender` |
| The rules for new tasks | Likely | `INewTaskRule` |
| Another database | Perhaps (Chapter 26) | `Data` and the repositories |
| What a task is | Hardly | Nobody. It may stay open |

::: rule Replay the change
Take a likely change and go through your design with it: which modules **must** be touched, and which must **not**? This takes ten minutes, and it finds problems before the change comes.
:::

{{sim replay}}

## Too much, too early

```csharp
interface ITitleFormatter { string Format(string title); }
class TrimTitleFormatter : ITitleFormatter { … }
interface ITitleFormatterFactory { … }
class TitleFormatterFactory : ITitleFormatterFactory { … }
enum TitleFormatterKind { Trim }
```

Five types. What they do is `title.Trim()`.

You know the short answer from Chapter 7: **YAGNI**, “you aren’t gonna need it”. Build what you need today, and keep it easy to change.

A rule of thumb:

1. **The first time:** write the simplest thing.
2. **The second time:** notice it, and accept it for now.
3. **The third time:** now you know what really differs. Extract it.

::: example What cannot wait
Some decisions are expensive to change later, and here “not yet” is wrong:

- how data is stored that lives for years
- addresses and formats that other programs use
- who may see what
:::

::: why
Is it not annoying to change the code for the third time? It is a refactoring of an hour, with tests. Compare it with five types that each reader has to understand for years, for a second kind of formatting that never came. And if it comes, it is usually different from what you had expected.
:::

::: mistakes
- **YAGNI as an excuse** for code without tests, without good names, or in one large method. These are things that you need today.
- **Settings that nobody has ever changed.** Each one doubles the number of cases you would have to test.
- **Words like “framework” and “engine”** in a program with five pages.
:::

## Quick check

{{ask ch11-9}}

## Explain it yourself

{{tell ch11-9}}
