---
chapter: 16
lesson: 2
needs:
  - "16.1 three kinds"
  - "12.2 layers"
---

# Who should catch it?

In a restaurant, a waiter drops a plate. He picks it up, and brings a new one. Nobody has to call the owner. Then the stove catches fire. Now the waiter should not say “I have taken care of it” and close the kitchen door. He should pass it on to somebody who can do something about it.

## Catch only what you can handle

::: rule Where to catch
Catch an exception only where you can do something **useful**: try again, use another way, or tell the user what happened. If you cannot do any of this, let it go on.
:::

An exception travels upward by itself: from the method to its caller, and to the caller of the caller. If nobody catches it, ASP.NET Core does it at the edge. The user sees a friendly page, or a problem document (15.5), and the log gets the whole story.

| Layer of TaskFlow | What it does |
|---|---|
| Infrastructure | Knows the raw ones. Tries again, or translates: “changed by somebody else” becomes a result |
| Application | Gives back results for what is expected. Lets bugs pass |
| Web | Turns results into pages and status codes |
| The edge | Catches the rest, **once**: log, and a 500 |

{{sim traveling}}

## Throw it, or give it back?

- **Give it back** if the caller will usually want to handle it: not found, not valid, changed by somebody else. Then it stands in the type of the method, and nobody can overlook it.
- **Throw** if it is a surprise: the disk is full, or the database is gone.

## Four ways to lose the truth

```csharp
catch (Exception) { }                                  // 1. gone
catch (Exception e) { throw e; }                       // 2. where did it happen? Write only: throw;
catch (Exception) { return null; }                     // 3. “not found”, or is the database down?
catch (Exception e) { logger.LogError(e, "…"); throw; }  // 4. and on each floor again
```

The fourth one looks harmless. But with five layers, you find the same mistake five times in the log, and look for five mistakes. Write it down **once**, where it is handled.

::: example Stop early
A method gets a negative number of days. It could calculate with it, and three methods later, something strange happens. Better:

```csharp
ArgumentOutOfRangeException.ThrowIfNegative(days);
```

This is a good first line for a method that is called by others. For what a *user* types, take a friendly message and not an exception.
:::

::: why
Is an empty `catch` really so bad, if the program works? It works *now*. Somebody wrote it at some point so that a red line would disappear. Since then, it has swallowed everything: also the full disk, and also the bug from last week. You will search for a mistake that leaves no trace. There is nothing harder.
:::

::: mistakes
- **`catch (Exception)` in the middle of the program.** At the edge, and in the loop of a background job, it is right.
- **Showing the user the text of the exception.** He does not understand it, and a stranger understands too much.
- **A new exception without the old one.** Hand it over: `new ImportException("The price is missing.", e)`.
:::

## Quick check

{{ask ch16-2}}

## Explain it yourself

{{tell ch16-2}}
