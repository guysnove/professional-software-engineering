---
chapter: 8
lesson: 9
needs:
  - "8.2 one reason to change"
  - "8.3 a new rule is a new class"
  - "6.10 requirements with an id"
---

# Two doors, one set of rules

A museum has a main entrance. There, somebody checks the tickets and says: “No large bags, please.” At the back is a small door for deliveries. Nobody ever thought about bags there. TaskFlow has two doors too: the form in the browser, and the API for other programs.

::: idea Where a rule belongs
A rule for the data belongs **behind** all doors, not at one of them.
:::

## The rules live at the front door

When you add a task with the form, three rules are checked: the date is not in the past, the project exists, and there is no open task with the same title. All three were written *inside* the method that handles the form. They could not be tested without a web request. And nobody else could use them.

We gave each rule a class of its own:

{{code taskflow-ch08/TaskFlow/Services/NewTaskRules.cs 5-22}}

A checker asks all of them. It knows no rule by name:

{{code taskflow-ch08/TaskFlow/Services/NewTaskRules.cs 59-78}}

The form now only turns the answers into messages:

{{code taskflow-ch08/TaskFlow/Controllers/TasksController.cs 99-104}}

## A new wish

People type 2062 when they mean 2026. A task that is due in 36 years is almost surely a typing mistake. So here is a new requirement, FR-TASK-4: at most five years ahead.

The whole change is one class with a few lines, and one line in the list:

{{code taskflow-ch08/TaskFlow/Program.cs 38-43}}

The form, the checker and the other rules stay as they are. This is “open for new behavior, closed for changes”, in a real program.

## The back door

Now that the rules can be used by anybody, a question comes up: who else should ask them? The API can add tasks too.

We wrote four tests: two bad dates, 2020 and 2062, each through both doors. We ran them against the *old* TaskFlow:

```text
TheForm_RefusesABadDate(due: "2020-01-15")   passed
TheForm_RefusesABadDate(due: "2062-11-18")   FAILED
TheApi_RefusesABadDate(due: "2020-01-15")    FAILED   expected: BadRequest, actual: Created
TheApi_RefusesABadDate(due: "2062-11-18")    FAILED   expected: BadRequest, actual: Created
```

The second line is no surprise, because the rule was new. But the third one is a real mistake, and it had been there since the first book. Through the API, you could add a task that was due in 2020.

{{sim doors8}}

The repair is short. The API asks the same checker:

{{code taskflow-ch08/TaskFlow/Api/TasksApiController.cs 57-62}}

::: example Errors and warnings
“You already have a task with this title” is a warning. A person can answer: add it anyway. A program that calls the API cannot answer. So it gets only the errors. This is a decision, and that is why there is a comment.
:::

Now all 87 tests pass, 76 from before and 11 new ones. Six of them check the two date rules without a web server and without a database.

::: why
Nobody had looked for this mistake. It became visible when the rules moved out of the form. As long as a rule is hidden inside a method, nobody asks “who else needs this?”. When it has a name and a class, the question comes by itself. This is a gain of the first principle that is easy to miss.
:::

::: mistakes
- **Checking only in the page.** Data comes in through each door, so the rule belongs behind the doors.
- **A clever system of rules for a single rule.** Here there were three, and a fourth was coming.
- **Moving the rules and changing them in one step.** We moved them first, and all old tests passed. Then came the new rule.
:::

## Quick check

{{ask ch8-9}}

## Explain it yourself

{{tell ch8-9}}
