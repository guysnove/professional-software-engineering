# How we test

| Folder | What belongs there | How long |
|---|---|---|
| `Unit` | One rule at a time. No database, no web server, no network, no real clock (`TestRulesTests` checks this) | A few seconds for all |
| `Integration` | Several real parts together: the web application, SQLite, files | About a quarter of a minute |
| `Architecture` | The rules about the structure and the services | A few seconds |

Tests with `Category=Growth` measure times. They run only when we ask for them.

```text
dotnet test --filter "FullyQualifiedName~Tests.Unit"      while you work
dotnet test --filter "Category!=Growth"                   before you hand in a change
dotnet run tools/coverage.cs                              which lines of the rules does no unit test run?
dotnet run tools/trace.cs                                 which requirement has no test?
```

## Each test

- The name says the situation and the result, as a sentence about the rule.
- Three parts: prepare, do one thing, check.
- It checks what the code does for others, and not how it does it.
- Somebody has seen it fail.
- A test for a requirement has the trait `Req`. Each repaired mistake gets a test.

## Which stand-in?

| You need | Take | Example |
|---|---|---|
| A fixed answer | A stub with NSubstitute | `NewTaskRulesTests` |
| Something that behaves like the real one | A fake by hand | `FakeAccountStore`, `InMemoryTaskRepository` |
| To see what went out | A spy by hand | `SpyChannel` in `NotificationRulesTests` |
| To check that something was (not) called | `Received` or `DidNotReceive`, and only if the call itself is the rule | `WithoutAProject_NobodyAsksTheDatabase` |

## Coverage

It shows where there are **no** tests. It does not show whether the others are good. So there is no number that we must reach.
