---
chapter: 17
lesson: 9
needs:
  - "17.5 a test without a check"
---

# White spots on the map

Old maps had white spots. There, nobody had ever been. The map did not say whether there were mountains or swamps. It only said: we do not know. This was honest, and very useful: everybody knew where the next journey had to go.

## Coverage

::: rule Coverage
**Coverage** says which lines of your code ran during the tests. A line that **never** ran was surely not checked. A line that **did** run was perhaps checked.
:::

We let only the small tests of TaskFlow run, and looked at the rules (the projects Domain and Application):

```text
   0 %  Models/ProjectInput.cs
   0 %  Models/StepInput.cs
  21 %  Notifications/Channels.cs        never ran: 18, 25, 27, 28, 31, 32, 33 …
  25 %  Notifications/DueReminders.cs    never ran: 14, 15, 16, 17, 18, 19 …
  47 %  Notifications/TaskEvents.cs      never ran: 22, 25, 26, 27, 28, 29 …
  61 %  Services/NewTaskRules.cs         never ran: 19, 28, 36, 38, 41, 42 …
  83 %  Services/AccountService.cs       never ran: 8, 33, 34, 35, 56, 57 …
65.4 % of 382 lines of the business logic ran.
```

Shortened a little. The rule “the project must exist”, the reminders, the e-mails: for these, there was no small test. Nobody had known this.

{{sim whitespots}}

## What the number does not say

The first test from lesson 5 runs every line of the discount. 100 percent coverage, and it checks nothing at all.

| The report says | What you know |
|---|---|
| 0 % | No test has ever been there. Is this a rule that matters? |
| 100 % | Each line ran. Whether somebody looked at the result is unknown |

So look at the **gaps**, and not at the number. And decide for each gap: is there a rule in it?

::: example What we left alone
One line in `AccountService` only hands on a question to the database. Others are simple properties of a class with data. A test for them would say that C# can store a value. We know this already. We did not write one.
:::

::: why
Why not simply demand 90 percent? Then you get 90 percent. People write tests that run lines, and check nothing, because this is the quickest way to the number. Economists know this as Goodhart’s law: as soon as a measure becomes a target, it is no longer a good measure. What helps is a question in each review: “Which rule in this change has no test?”
:::

::: mistakes
- **Being proud of a number.** 80 percent can be better than 95.
- **Measuring all tests together.** A large test runs through thousands of lines and checks three. Then everything looks covered.
- **Forgetting the other half of an `if`.** Was there ever a case for “no”?
:::

## Quick check

{{ask ch17-9}}

## Explain it yourself

{{tell ch17-9}}
