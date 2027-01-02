# The settings

A test checks that no setting is missing here (`DocumentTests`). The values come from `appsettings.json`. On a server, set them as variables of the environment, with two underscores: `TaskFlow__DueSoonDays=3`.
TaskFlow checks them when it starts. With a wrong one, it does not start, and says which one.

| Setting | If you say nothing | What it means |
|---|---|---|
| `TaskFlow:SiteName` | `TaskFlow` | The name in the menu, at most 40 characters |
| `TaskFlow:DueSoonDays` | 2 | For how many days ahead a task counts as “due soon”, and when the reminder comes |
| `TaskFlow:MinutesBetweenReminders` | 60 | How often we look for tasks that are due soon. 0 turns it off |
| `TaskFlow:SecondsToRemember` | 30 | For how long the numbers in the menu may be old if something has changed them from outside. 0 remembers nothing |
| `Email:From` | `taskflow@example.com` | The sender. Change it |
| `Email:SiteUrl` | `https://localhost:7001` | The address of TaskFlow, for the links in e-mails. Change it |
| `Email:Server` | nothing | The mail server. Without it, and without a folder, TaskFlow sends no e-mails, and does not offer them |
| `Email:Port` | 587 | Its port |
| `Email:UserName` | nothing | For a server that wants to know who is sending |
| `Email:Password` | nothing | **Never in a file of this project.** See below |
| `Email:PickupFolder` | nothing (`mail-outbox` in Development) | A folder that gets the e-mails as files, instead of a server |
| `Email:Attempts` | 8 | How often we try to send an e-mail. Then a person has to look at it |
| `Email:SecondsBetweenLooks` | 5 | How often we look into the outbox |
| `Email:SecondsBetweenAttempts` | 30 | The pause after the first try. It doubles each time |
| `Email:SecondsForOneEmail` | 30 | For how long we wait for the mail server in one try |
| `ConnectionStrings:TaskFlow` | `Data Source=taskflow.db` | Where the database is. The **folder** must exist. The file is created |
| `DataProtection:KeysPath` | a folder of the user | Where the keys for the sign-in are. If they get lost, everybody is signed out |
| `Proxy:TrustedNetwork` | only this computer | The network of the proxy in front of TaskFlow, such as `172.31.25.0/24`. Whoever is in it may say who is really asking. Needed with containers |
| `Monitoring:Key` | nothing | The key for `/health/details`. Without it, this page does not exist. Treat it like a password |
| `OTEL_EXPORTER_OTLP_ENDPOINT` | nothing | The address of a collector for numbers and traces. Without it, nothing is sent |
| `RateLimits:SignInPerMinute` | 5 | Tries to sign in, for each address on the network |

## Passwords

On your computer: `dotnet user-secrets set "Email:Password" "…" --project TaskFlow`. On a server: the variable `Email__Password`, in a file that only the administrator may read.
