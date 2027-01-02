---
chapter: 19
lesson: 9
needs:
  - "19.6 mistakes on purpose"
---

# TaskFlow: eleven survivors

Now we wanted to know how awake our tests are. We wrote a small tool, `tools/mutate.cs`. It works on a copy of TaskFlow, makes one small mistake, runs the small tests, puts it back, and makes the next one. Then we went to get a coffee.

## The result

| File | Noticed |
|---|---|
| `PriorityRules` (new, test-first) | 7 of 7 |
| `TaskItem` | 10 of 10 |
| `DueReminders` | 2 of 2 |
| `AccountService` | 11 of 13 |
| `NewTaskRules` | 10 of 15 |
| `TaskListQuery` | 5 of 9 |

Together: 45 of 56. Eleven had survived.

## Three of them

```text
SURVIVED  “||” became “&&” in: .Where(t => Project is null || t.ProjectId == Project)
```

The filter by project could have been completely broken. No small test would have noticed it.

```text
SURVIVED  “false” became “true” in: public bool IsWarning => false;
```

This one is unpleasant. “A new task cannot be due in the past” is an *error*. If it became a *warning*, the user could simply click it away.

```text
SURVIVED  “==” became “!=” in: if (result == …SuccessRehashNeeded)
```

If the protection for passwords gets stronger, old entries are renewed when somebody signs in. Nobody had ever checked whether this happens.

::: rule A survivor is a question
Ask for each survivor: “Would a user notice it?” If yes, a test is missing. If no, leave it alone.
:::

{{sim survivors}}

## Afterward

Three new tests, with five cases together. Now it is 53 of 56. And the last three?

- `2` became `3`, in a place where only the *order* counts. The program does the same as before. No test can notice it.
- A usual value that nobody uses at the moment. We left it alone.
- After a lock, the counter for wrong passwords begins at 0. With 1, there would be only four tries in place of five. Would a user notice it? This is an exercise for you.

::: example And what had coverage said?
About the lines with `IsWarning`, it had warned us. They were white spots in the report from Chapter 17. We had seen them, and passed on: “only a simple property”. About the filter by project, it had said nothing. This line had run in several tests, and nobody had looked at its result. Coverage answers: “Was anybody here?” The mutants ask: “And was he awake?”
:::

::: why
Why is the new file so much better than the old ones? It was written test-first. Each line exists because a test was red. So there is hardly anything that one can break without a test noticing it. The old ones got their tests afterward, and there, you test what comes to your mind.
:::

::: mistakes
- **Running it over the whole program**, for three hours, and then having 400 survivors before you. Begin with one file.
- **Writing tests for the tool.** A test that only kills a mutant, and explains no rule, does not help anybody.
:::

## Quick check

{{ask ch19-9}}

## Explain it yourself

{{tell ch19-9}}
