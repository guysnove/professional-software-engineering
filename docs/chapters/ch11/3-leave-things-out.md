---
chapter: 11
lesson: 3
needs:
  - "11.2 a small door"
  - "7.3 one job for each method"
---

# Leave things out

The map of a subway shows neither houses nor streets, and the distances are wrong. Still, it is exactly right for you, because you want to know where to change trains. A photo from the air shows much more, and it would help you much less. Leaving out the right things is the art.

## Abstraction

::: rule Abstraction
An **abstraction** is a simple view of something. It keeps what its user needs, and it leaves out the rest.
:::

You use them all day:

| Abstraction | You think | It hides |
|---|---|---|
| `List<T>` | add, count, take the third one | An array that is copied into a larger one |
| `HttpClient` | get this page | Connections, encryption, DNS |
| `INotificationChannel` | tell this person | Tables, mail servers, second attempts |
| Each good name of a method | what happens | how it happens |

A good abstraction has a simple test: **it lets you stop reading.**

## One height

Abstraction also matters inside a method. Look at this one:

```csharp
var project = await FindProjectAsync(id);
foreach (var t in project.Tasks)
    if (!t.Done && t.Due is not null && t.Due < DateOnly.FromDateTime(DateTime.Now))
        t.Title = "LATE: " + t.Title.Trim();
await NotifyOwnerAsync(project);
```

The first line tells a story. Then you crawl into the details, and the last line tells the story again. This is better:

```csharp
var project = await FindProjectAsync(id);
MarkLateTasks(project, today);
await NotifyOwnerAsync(project);
```

Now all lines stand at the same height. Who wants the details goes down one floor.

{{sim floors}}

## Each abstraction leaks

The simple view is never complete. Joel Spolsky calls this the *law of leaky abstractions*: some detail shows through, mostly when something is slow or fails.

::: example Where you have seen it
- `GetAll()` from Chapter 10 looked like “a collection”. That it loaded the whole table became visible only in the speed.
- `list.Contains(x)` looks like a simple question. But it goes through the list, item by item (Chapter 2).
- `await client.GetStringAsync(...)` looks like a normal call. But the network can be down.
:::

::: why
If each abstraction leaks, why use them? Because you need the details in one case out of a hundred, and in the other 99 you can forget them. But know roughly what is behind it. Then you recognize the one case.
:::

::: mistakes
- **Leaving out what the user needs.** If sending can fail, the simple view must say so.
- **An abstraction that only has another name:** `SaveToSqlite()` becomes `IStorage.SaveToSqlite()`. Nothing was left out.
- **The word is mistaken for “more interfaces”.** A good name is an abstraction too, and often the cheapest.
:::

## Quick check

{{ask ch11-3}}

## Explain it yourself

{{tell ch11-3}}
