---
title: TaskFlow
hide: [navigation]
---

# TaskFlow, the app that runs through this book

TaskFlow is a web app for tasks. You add tasks, put them into projects, divide them into steps, and mark them as done.
{ .lead }

## Where it comes from

You build it step by step in the first book, [C# and ASP.NET Core: From Zero to a Real Web App](https://guysnove.github.io/dotnet-book/). [This page](https://guysnove.github.io/dotnet-book/taskflow/) shows how it grew there. The finished app is **version 1**, and this book starts with it.

| Part | What version 1 has |
|---|---|
| Pages | ASP.NET Core MVC with .NET 10 |
| Data | SQLite, through Entity Framework Core |
| People | Accounts, and everyone sees only their own tasks |
| For other programs | A web API |
| Safety | Security headers, limits for too many requests, protected forms |
| Checks | 41 automatic tests |

## Get the code

```text
git clone https://github.com/guysnove/professional-software-engineering.git
cd professional-software-engineering/code/taskflow-v1
dotnet test TaskFlow.slnx
dotnet run --project TaskFlow
```

The third line runs the tests, and the fourth starts the app. The terminal shows its address. You need the [.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0).

Other comments, such as “Chapter 25”, mean the chapters of the first book.

## What this book has added

| Chapter | What is new | Tests | Code |
|---|---|---|---|
| [2](chapters/ch02/9-taskflow-warns-you.md) | A warning when you add a task that you already have | 54 | [taskflow-ch02](https://github.com/guysnove/professional-software-engineering/tree/main/code/taskflow-ch02) |
| [3](chapters/ch03/9-taskflow-learns-to-search.md) | A search box for the task list | 67 | [taskflow-ch03](https://github.com/guysnove/professional-software-engineering/tree/main/code/taskflow-ch03) |
| [4](chapters/ch04/10-tasks-that-wait.md) | Tasks that wait for other tasks, without circles | 74 | [taskflow-ch04](https://github.com/guysnove/professional-software-engineering/tree/main/code/taskflow-ch04) |
| [5](chapters/ch05/10-a-line-on-every-page.md) | The line at the top of each page no longer loads all tasks | 75 | [taskflow-ch05](https://github.com/guysnove/professional-software-engineering/tree/main/code/taskflow-ch05) |
| [6](chapters/ch06/10-from-the-wish-to-the-test.md) | A list of requirements, and a small program that finds those without a test | 76 | [taskflow-ch06](https://github.com/guysnove/professional-software-engineering/tree/main/code/taskflow-ch06) |
| [7](chapters/ch07/9-let-tools-help.md) | A shared style, no warnings, and an automatic check that keeps it so | 76 | [taskflow-ch07](https://github.com/guysnove/professional-software-engineering/tree/main/code/taskflow-ch07) |
| [8](chapters/ch08/9-two-doors.md) | The rules for a new task in classes of their own, the same for the form and the API | 87 | [taskflow-ch08](https://github.com/guysnove/professional-software-engineering/tree/main/code/taskflow-ch08) |
| [9](chapters/ch09/9-the-largest-class.md) | The largest class is smaller, a list of technical debts, and more tests. Users see no difference | 95 | [taskflow-ch09](https://github.com/guysnove/professional-software-engineering/tree/main/code/taskflow-ch09) |
| [10](chapters/ch10/9-news-from-taskflow.md) | Notifications: a task is due soon, or can start now. In TaskFlow, and by e-mail if you like | 109 | [taskflow-ch10](https://github.com/guysnove/professional-software-engineering/tree/main/code/taskflow-ch10) |
| [11](chapters/ch11/8-taskflow-measures-itself.md) | The modules are written down, and a test guards their borders. Users see no difference | 113 | [taskflow-ch11](https://github.com/guysnove/professional-software-engineering/tree/main/code/taskflow-ch11) |
| [12](chapters/ch12/8-taskflow-in-four-projects.md) | Four projects. The rules no longer know the database. Users see no difference | 121 | [taskflow-ch12](https://github.com/guysnove/professional-software-engineering/tree/main/code/taskflow-ch12) |
| [13](chapters/ch13/8-taskflow-checks-itself.md) | TaskFlow checks its services at each start, in production too, and a test travels in time | 130 | [taskflow-ch13](https://github.com/guysnove/professional-software-engineering/tree/main/code/taskflow-ch13) |
| [14](chapters/ch14/9-the-circle-that-slipped-in.md) | Two requests in the same moment can no longer close a circle, and the count in the menu uses an index | 132 | [taskflow-ch14](https://github.com/guysnove/professional-software-engineering/tree/main/code/taskflow-ch14) |
| [15](chapters/ch15/10-taskflow-makes-a-promise.md) | The API: errors in one shape, pages, requests that may be repeated, and a promise that a test guards | 148 | [taskflow-ch15](https://github.com/guysnove/professional-software-engineering/tree/main/code/taskflow-ch15) |
| [16](chapters/ch16/10-the-click-of-four-seconds.md) | E-mails go out in the background, with a time limit, and background jobs can be stopped | 157 | [taskflow-ch16](https://github.com/guysnove/professional-software-engineering/tree/main/code/taskflow-ch16) |
| [17](chapters/ch17/10-a-test-finds-a-mistake.md) | Small tests for rules that had none, a tool for coverage, and a mistake that they found | 180 | [taskflow-ch17](https://github.com/guysnove/professional-software-engineering/tree/main/code/taskflow-ch17) |
| [18](chapters/ch18/9-the-journey-of-a-task.md) | Tests from the request to the database, one with a real browser, and two repaired mistakes | 189 | [taskflow-ch18](https://github.com/guysnove/professional-software-engineering/tree/main/code/taskflow-ch18) |
| [19](chapters/ch19/8-priorities-test-first.md) | Priorities that rise when a date comes closer, written test-first, and a tool that tests the tests | 211 | [taskflow-ch19](https://github.com/guysnove/professional-software-engineering/tree/main/code/taskflow-ch19) |
| [20](chapters/ch20/10-five-findings.md) | A security review with five findings, and tests that play an attacker | 231 | [taskflow-ch20](https://github.com/guysnove/professional-software-engineering/tree/main/code/taskflow-ch20) |
| [21](chapters/ch21/10-is-today-overdue.md) | Agreements for working together, a check for commit messages, and a list of the overdue tasks | 234 | [taskflow-ch21](https://github.com/guysnove/professional-software-engineering/tree/main/code/taskflow-ch21) |
| [22](chapters/ch22/10-a-plan-for-the-teams.md) | How we plan, a plan for the teams, and a program that plays through when it will be finished | 234 | [taskflow-ch22](https://github.com/guysnove/professional-software-engineering/tree/main/code/taskflow-ch22) |
| [23](chapters/ch23/11-the-house-without-a-door.md) | A README, a map of all documents, instructions that were tried out, and checks for links and missing pages | 240 | [taskflow-ch23](https://github.com/guysnove/professional-software-engineering/tree/main/code/taskflow-ch23) |
| [24](chapters/ch24/9-it-turns-around-by-itself.md) | Exact versions, a package that is built once, and a delivery that goes back by itself if it is not healthy | 243 | [taskflow-ch24](https://github.com/guysnove/professional-software-engineering/tree/main/code/taskflow-ch24) |
| [25](chapters/ch25/9-a-recipe-nobody-had-cooked.md) | An image that really starts, and the whole system with one command, behind a proxy | 247 | [taskflow-ch25](https://github.com/guysnove/professional-software-engineering/tree/main/code/taskflow-ch25) |
| [26](chapters/ch26/9-two-thousand-tasks.md) | Long lists in pages, one question for all steps, and tools for measuring | 255 | [taskflow-ch26](https://github.com/guysnove/professional-software-engineering/tree/main/code/taskflow-ch26) |
| [27](chapters/ch27/9-two-numbers-in-the-menu.md) | A small memory for the menu, and an experiment with two copies | 263 | [taskflow-ch27](https://github.com/guysnove/professional-software-engineering/tree/main/code/taskflow-ch27) |
| [28](chapters/ch28/9-the-outbox.md) | An outbox for the e-mails, and a job that cleans up | 264 | [taskflow-ch28](https://github.com/guysnove/professional-software-engineering/tree/main/code/taskflow-ch28) |
| [29](chapters/ch29/10-it-calls-for-help.md) | Numbers, health in two parts, a guard, and instructions for an alarm | 270 | [taskflow-ch29](https://github.com/guysnove/professional-software-engineering/tree/main/code/taskflow-ch29) |
| [30](chapters/ch30/5-what-is-missing.md) | A backup that has been brought back, a review with evidence, and version 1.1.0 | 273 | [taskflow-ch30](https://github.com/guysnove/professional-software-engineering/tree/main/code/taskflow-ch30) |

New lines in the code have a comment such as “Book 2, chapter 2”.

## Where it goes

In this book, TaskFlow becomes a program for a professional team, one part at a time:

1. **Computer science foundations:** faster search, and tasks that depend on each other
2. **Clean code and design:** clear requirements, and code that is easier to change
3. **Architecture:** clear layers, careful data and a well-designed API
4. **Testing, quality and security:** more tests, and a full check of its security
5. **Teamwork and delivery:** reviews, automatic publishing and containers
6. **Performance and production:** measured speed, caching, and a clear view of the running app
