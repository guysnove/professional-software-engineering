# How we test

| Folder | What belongs there | How long |
|---|---|---|
| `Unit` | One rule at a time. No database, no web server, no network, no real clock (`TestRulesTests` checks this) | A few seconds for all |
| `Integration` | Several real parts together: the web application, SQLite, files | About a quarter of a minute |
| `EndToEnd` | The most important journeys, in a real browser | Several seconds for each |
| `Architecture` | The rules about the structure and the services | A few seconds |

Tests with `Category=E2E` need a browser (see `NewTaskInABrowserTests`). Tests with `Category=Growth` measure times. They run only when we ask for them.

```text
dotnet test --filter "FullyQualifiedName~Tests.Unit"      while you work
dotnet test --filter "Category!=Growth&Category!=E2E"     before you hand in a change
dotnet run tools/coverage.cs                              which lines of the rules does no unit test run?
dotnet run tools/trace.cs                                 which requirement has no test?
```

Tests with `Category=Security` play a visitor who wants to get in. They belong to [the threat model](security/threat-model.md).

## Each test

- The name says the situation and the result, as a sentence about the rule.
- Three parts: prepare, do one thing, check.
- It checks what the code does for others, and not how it does it.
- Somebody has seen it fail.
- A test for a requirement has the trait `Req`. Each repaired mistake gets a test.

## Large tests

- Each test makes its own user, with an address that nobody else has (`NewUserAsync`). It looks only at the data of this user.
- It checks the answer **and** the database.
- The environment is called “Testing”. In “Development”, the first user gets sample tasks.
- Only what is outside is replaced: the clock and the mail server.
- No `Task.Delay`. Wait for the event (`Eventually`, or `Expect` of Playwright).
- A test that is red now and then is a mistake, in the test or in TaskFlow. Nobody runs it again until it is green.

## Which stand-in?

| You need | Take | Example |
|---|---|---|
| A fixed answer | A stub with NSubstitute | `NewTaskRulesTests` |
| Something that behaves like the real one | A fake by hand | `FakeAccountStore`, `InMemoryTaskRepository` |
| To see what went out | A spy by hand | `SpyChannel` in `NotificationRulesTests` |
| To check that something was (not) called | `Received` or `DidNotReceive`, and only if the call itself is the rule | `WithoutAProject_NobodyAsksTheDatabase` |

## Test first

For rules, and for each repaired mistake: a list of examples, then one red test at a time, the simplest code that makes it green, and then tidying up.

## Testing the tests

`dotnet run tools/mutate.cs FILE` makes one small mistake after the other and shows which ones no small test notices. It takes a minute or two for each file.
Use it for files with important rules, after you have changed them. Not each survivor needs a test: some mistakes change nothing that anybody can notice.

## Coverage

It shows where there are **no** tests. It does not show whether the others are good. So there is no number that we must reach. In the automatic build, there is a floor of 75 %, so that it does not get worse unnoticed.
