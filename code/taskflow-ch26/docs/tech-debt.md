# Technical debt

**Repair** is what it would cost to fix it now. **Interest** is what it costs us as long as it stays.
We pay first where the interest is high and the repair is small. What we accept, we write down.

| Id | What | Interest | Repair | Decision |
|---|---|---|---|---|
| ~~D-1~~ | ~~The rule “the project must exist” was also written in the API~~ | | | Paid in Chapter 15 |
| D-7 | The answers for repeated requests are never deleted | The table grows | Small | With the background jobs, chapter 28 |
| D-8 | The API takes the same class as the form. So it has a field `allowDuplicate` that only the form needs | Confuses other programs. Removing it breaks the promise | Small | With a version 2 of the API |
| D-9 | E-mails wait in memory. What is still waiting when the app stops is lost (the notification in TaskFlow is not) | An e-mail is missing now and then, and the log says how many | Medium | Accept for reminders. Look again in Chapter 28 |
| D-2 | The list hands its values to the page with names in quotation marks (`ViewData["Show"]`) | A typing mistake shows up only on the page | Small | Accept, until the page gets more values |
| D-3 | The page of a task loads all tasks for its list “may wait for” | Slow for users with thousands of tasks | Medium | Accept, and measure again in Chapter 26 |
| ~~D-4~~ | ~~`Program.cs` gets longer with each chapter~~ | | | Paid in Chapter 12: each layer registers its own classes |
| D-6 | `TasksController` takes six things in its constructor | A sign of several jobs: list, details, forms. Since Chapter 19, the list also asks for the clock | Medium | Split it when the next page for tasks is added |
| ~~D-5~~ | ~~The largest class decided what the list shows, and nothing tested it~~ | | | Paid in Chapter 9 |

## Questions, not debts

- Q-1: A search for “report” does not find “Archive old reports”, because only whole words count. Is this what users want? Ask them. Do not change it while cleaning up.
