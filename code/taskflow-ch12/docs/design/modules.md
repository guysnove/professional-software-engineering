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
| UseCases | Application | Notifications, Services, Models, Settings, Common |
| Settings | Application | nothing |
| Data | Infrastructure | Services, Notifications (their ports), Models, Common |
| Controllers, Api, ViewComponents | Web | UseCases, Notifications, Services, Models, Settings, Common |
| Security | Web | Services (its port `ICurrentUser`) |
| TagHelpers, Middleware | Web | nothing |

There are no circles, and the web never uses Data. Only `Program.cs` knows all layers.

## Decisions

| Decision | Why | Look again when |
|---|---|---|
| Simple entities with public setters | Entity Framework fills them. The rules stand in the application | A rule for the same entity appears in several services |
| Use cases have no interface | There is one of each, and the tests use the real one | A test needs a fake |
| Each repository saves on its own | Each use case changes one thing | A use case must change two things together (chapter 14) |
