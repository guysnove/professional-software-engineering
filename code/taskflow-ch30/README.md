# TaskFlow

A web app for tasks: with projects, steps, tasks that wait for each other, and reminders. For one person, and soon for small teams.

## Try it out

You need the [.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0).

```text
dotnet test TaskFlow.slnx --filter "Category!=E2E&Category!=Growth"
dotnet run --project TaskFlow
```

The first command takes about a minute, and ends with `Passed!`. The second one prints an address. Open it, and register with any address, such as `ana@example.com`.
Or, if you have Docker and no .NET: `docker compose up --build`, and then http://localhost:8080.

If something does not work: [Getting started](docs/getting-started.md) goes through it step by step.

## Where is what?

| I want to … | Here |
|---|---|
| work on it | [Getting started](docs/getting-started.md), then [How we work together](CONTRIBUTING.md) |
| call it from my program | [How our API behaves](docs/api/guidelines.md) |
| run it on a server | [The settings](docs/settings.md), and the folder [Deploy](Deploy) |
| understand how it is built | [The structure in three pictures](docs/architecture.md) |
| report a security hole | [Security](SECURITY.md). Please not in public |
| know what is planned | [How we plan](docs/planning/README.md) |

Everything else is in [the map of all documents](docs/README.md).
