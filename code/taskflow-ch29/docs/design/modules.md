# The structure of TaskFlow

`LayerRulesTests` and `ModuleRulesTests` contain the tables of this page too, and compare them with the code in each test run.
Change both together. Why it looks like this: [decision 1](../decisions/0001-four-projects.md).

## Four projects

| Project | Layer | Its job | May use |
|---|---|---|---|
| `TaskFlow.Domain` | Domain | What a task, a project and a user are, and which rules hold for them | nothing |
| `TaskFlow.Application` | Application | What TaskFlow does: rules, use cases, notifications. It says what it needs, as interfaces (ports) | Domain |
| `TaskFlow.Infrastructure` | Infrastructure | The adapters: Entity Framework with SQLite, e-mail, the background job | Application |
| `TaskFlow` | Web | Pages, API, sign-in. `Program.cs` puts all together | Application, Infrastructure |

```text
TaskFlow (web) ──> Application ──> Domain
       └────> Infrastructure ──┘ (uses Application)
```

## The modules (folders)

| Module | Project | May use |
|---|---|---|
| Models | Domain (and the forms in Application) | Common |
| Common | Domain | nothing |
| Services | Application | Models, Settings, Common |
| Notifications | Application (the mail adapter and the job in Infrastructure) | Services, Models, Settings, Common |
| UseCases | Application | Notifications, Services, Measuring, Models, Settings, Common |
| Measuring | Application | nothing. What TaskFlow counts about itself |
| Settings | Application | nothing |
| Data | Infrastructure | Services, Notifications, Measuring (their ports), Models, Common |
| Outbox | Infrastructure | Data, Notifications (its ports), Measuring, Models, Settings |
| Caching | Infrastructure | Services (a port that it wraps), Models, Settings |
| Controllers, Api, ViewComponents | Web | UseCases, Notifications, Services, Models, Settings, Common |
| Security | Web | Services (its port `ICurrentUser`) |
| Middleware | Web | Measuring |
| Monitoring | Web | Measuring, Notifications. Health, and where the numbers go |
| TagHelpers | Web | nothing |

There are no circles, and the web never uses Data. Only `Program.cs` knows all layers.

## How long an object lives

| Lifetime | In TaskFlow | It must not |
|---|---|---|
| Scoped: one for each request | The database context, and all that uses it: repositories, rules, `Notifier`, use cases. Also `CurrentUser` | be held by something that lives longer |
| Singleton: one for all | The clock, the adapter for the mail server, the settings, the background jobs, `TaskFlowNumbers` | remember anything about one user |
| Transient: a new one each time | Nothing so far | |

A class with two registrations is created once, and the second registration hands on the first ([decision 2](../decisions/0002-check-the-services.md)).

## How the data stays right

| Kind of change | What protects it | Where |
|---|---|---|
| A fact that must always hold | A rule in the database | Required fields, priority, one account for each address, one message for each key |
| Somebody edits a form for minutes | A version: save only if nobody else has saved | `EfTaskRepository.UpdateAsync` |
| One value is set or counted up | One statement in the database, without reading first | `MarkDoneAsync` |
| First look, then write | A transaction around both, which lets only one in | `EfDependencyRepository.AddAsync`, `EfStepRepository.AddAsync` |
| A change, and a message about it | One transaction around both (`IUnitOfWork`). The e-mail is a row in the outbox, and is sent afterward | `CompleteTask`, `Notifier`, `EfOutbox` |

## Work in the background

| Job | What it does | If one thing fails | If one thing hangs | When the app stops |
|---|---|---|---|---|
| `EmailWorker` | Looks into the outbox each 5 seconds, and sends what is due | 8 tries with growing pauses, then it is put aside with the reason | Another try later, after 30 seconds | Stops at once. What is waiting, waits in the database |
| `CleaningUp` | Throws away old answers and sent e-mails, once a day | The log, and tomorrow again | | Stops |
| `DueReminderService` | Looks for tasks that are due soon, again and again | The log, and the next run tries again | | Stops between two reminders |

Rules: no `async void`, no `.Result`, nothing is started without somebody who waits for it, and each long wait gets a `CancellationToken`.

## Decisions

| Decision | Why | Look again when |
|---|---|---|
| Simple entities with public setters | Entity Framework fills them. The rules stand in the application | A rule for the same entity appears in several services |
| Use cases have no interface | There is one of each, and the tests use the real one | A test needs a fake |
| Each repository saves on its own | Each use case changes one thing | A use case must change two things together (chapter 14) |
