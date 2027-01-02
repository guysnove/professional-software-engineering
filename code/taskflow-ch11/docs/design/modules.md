# The modules of TaskFlow

A module is a folder in `TaskFlow/` with its own namespace.
`ModuleRulesTests` contains the table “Who may use whom” too, and compares it with the code in each test run. Change both together.

## What each module does

| Module | Its job | What it hides |
|---|---|---|
| Controllers, Api, ViewComponents, TagHelpers, Middleware (“the web”) | Turns requests into calls, and results into pages or JSON | Addresses, forms, status codes |
| Notifications | Tells people about things | Channels, e-mail, second attempts, keys |
| Services | Keeps the rules of TaskFlow | Queries, “only my own tasks”, how passwords are protected |
| Data | Stores everything | The database, its tables and migrations |
| Models | Gives the things names: task, project, user | – |
| Settings | Holds and checks the settings | – |
| Common | Small helpers that know nothing about TaskFlow | – |

## Who may use whom

| Module | May use |
|---|---|
| The web | Services, Notifications, Models, Settings, Common |
| Notifications | Services, Data, Models, Settings, Common |
| Services | Data, Models, Settings, Common |
| Data | Models, Common |
| Models, Settings, Common | nothing of TaskFlow |

1. There are no circles.
2. The web never uses Data. It asks a service, because the rule “only my own tasks” lives there.
3. Data knows nothing about the modules above it.

## Decisions

| Decision | Why | Look again when |
|---|---|---|
| Folders and a test, and not several projects | The borders still move. A folder is moved in minutes | The borders have been quiet for some time |
| Notifications may use Data directly | One more layer would pass on calls and hide nothing | A second kind of storage appears |
| `AccountService` has no interface | There is one, and no test needs a fake | A test needs a fake |
