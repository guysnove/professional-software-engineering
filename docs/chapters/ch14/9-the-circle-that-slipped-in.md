---
chapter: 14
lesson: 9
needs:
  - "14.6 write skew"
  - "14.7 taking turns"
  - "4.10 no circles among tasks"
---

# The circle that slipped in

“Write text” waits for “Order logo”. Since Chapter 4, TaskFlow makes sure that “Order logo” cannot wait for “Write text” at the same time, because then neither could ever start. Before saving, it looks whether a circle would arise. Is this enough? Think of the two doctors.

## The gap

`AddAsync` did this, in this order:

1. Read all arrows.
2. Would the new one close a circle? No.
3. Save the new arrow.

Now two tabs of a browser send opposite arrows in the same moment:

| Time | Tab 1: text → logo | Tab 2: logo → text |
|---|---|---|
| 1 | reads: no arrows | |
| 2 | | reads: no arrows |
| 3 | no circle, saves | |
| 4 | | no circle, saves |

Both are right, and together they have built a circle.

## Make the worst moment certain

How do you test something that happens once in a million times? You do not wait for luck. A small helper in the test **stops** each request after reading, until the other one has read as well. So both are in the gap, each time.

{{code taskflow-ch14/TaskFlow.Tests/Integration/DependencyRaceTests.cs 29-34}}

```text
Assert.Equal() Failure: Values differ
Expected: 1
Actual:   2
```

Two arrows. The circle is in the database. This mistake has been in TaskFlow since Chapter 4, and 130 tests had not seen it.

## Which protection?

- A **constraint**? “No circles in a graph” is no rule for one row. The database cannot express it.
- **One statement**? We must look at many rows first.
- A **version**? Each tab adds a *new* row. There is nothing old that has changed.
- **Taking turns**. This fits.

{{code taskflow-ch14/TaskFlow.Infrastructure/Data/EfDependencyRepository.cs 30-38}}

…then the check, as before, and at the end:

{{code taskflow-ch14/TaskFlow.Infrastructure/Data/EfDependencyRepository.cs 58-61}}

The transaction begins **before** the first look. With SQLite, Entity Framework takes the right to write at this moment. The second request waits in line 34. When it goes on, it sees the arrow of the first one, and says what it always says: “That would create a loop where nothing can start”.

{{sim race}}

::: rule Look and write belong together
If a rule needs a look at the data first, the look and the writing must be **one unit**, in which nobody else can write.
:::

::: example A second one of the same kind
Steps of a checklist get positions: 1, 2, 3. A new step gets “the highest one, plus 1”. Read, calculate, write. Two new steps at the same moment would both become number 4. This is not dangerous, but the order would jump. We protected it in the same way.

Look for this pattern in your code: *read something, decide, write something else*.
:::

132 tests now. For the users, nothing has changed, except that one impossible thing has become really impossible.

::: why
With another database, would this code be right too? Not for sure. PostgreSQL lets several people write at the same time, and `BeginTransactionAsync()` alone would not help there. You would ask for the level `Serializable` and try again if the database refuses. The idea stays: one after the other. The means depend on the database. Our decision is written down in `docs/design/modules.md`.
:::

::: mistakes
- **A transaction around the saving only.** The gap is *before* it.
- **A test that waits with `Sleep` and hopes.** It fails once in fifty runs, and soon, everybody ignores it.
- **Forgetting an end for the waiting.** After the repair, the second request can never get to the meeting point. Our helper gives up after two seconds. Otherwise, the test would hang forever.
:::

## Quick check

{{ask ch14-9}}

## Explain it yourself

{{tell ch14-9}}
