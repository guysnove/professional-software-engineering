# 1. Four projects, and all arrows point to the rules

Status: accepted (book 2, chapter 12)

## Situation

TaskFlow was one project. Tests guarded the borders between folders (chapter 11), but the compiler allowed everything.
`Notifier`, `ReadyTasksObserver`, `DueReminders` and `AccountService` contain rules, and they used Entity Framework directly.

## Decision

Four projects: Domain, Application, Infrastructure and the web. References point to the domain only.
The application says what it needs as interfaces. Infrastructure implements them.

## What follows

- A rule that uses the database directly does not compile any more.
- Rules and use cases can be tested without a database.
- Another database or mail service changes Infrastructure only.
- There are more projects and more files. A new field of a task touches up to three of them.
- The web still refers to Infrastructure, because `Program.cs` puts everything together. So only a test stops a controller that uses the database.

## What we did not choose

- **One project with tests only.** Good while the borders moved. They have been quiet now.
- **A project for each feature, and a library that sends each call through a mediator.** More ceremony than a small team needs.
