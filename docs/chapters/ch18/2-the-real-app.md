---
chapter: 18
lesson: 2
needs:
  - "18.1 gaps"
  - "13.3 the last recipe wins"
---

# The real app, inside a test

A flight simulator does not show a picture of a cockpit. It *is* a cockpit, with the real switches, the real instruments and the real software. Only the sky is a picture. So a pilot can practice a fire in the engine without an engine burning. What is replaced is exactly what lies outside.

## A server without a network

In ASP.NET Core, the class is called `WebApplicationFactory`. It starts your **real** `Program.cs`, with all services, all middleware, and the real database. And it gives you a client that sends requests to it, without a network.

{{fig ch18-factory | The test sends a request to the real app, which runs through sign-in, controller and rules to a real database. Only the clock and the mail server are replaced | Almost everything is real. Only what lies outside is replaced.}}

You have known it since the C# book: `TaskFlowFactory`. For this chapter, there is a second one that builds on it:

{{code taskflow-ch18/TaskFlow.Tests/Integration/WorkflowFactory.cs 8-21}}

::: rule Replace only the outside
Let everything run as it does for the users. Replace only what lies **outside**: the clock, the mail server, services of other companies. And each test class gets its **own** database.
:::

{{sim simulator}}

## Three ways to change something

| You want to change | You write | It works because |
|---|---|---|
| A setting | `builder.UseSetting("Email:PickupFolder", …)` | The app reads it like any other setting |
| The environment | `builder.UseEnvironment("Testing")` | The app asks for its name |
| A service | `builder.ConfigureTestServices(…)` | It comes last, and the last recipe wins (13.3) |

Lines 16 and 17 look harmless. In lesson 9, you will see what they have cost us.

::: example The smallest large test
```csharp
var response = await app.CreateClient().GetAsync("/health");
response.EnsureSuccessStatusCode();
```

Two lines, and a lot is tested: the settings are complete, all services can be built, the migrations run, and the database answers. If you have time for only one large test, take this one.
:::

::: why
Why not simply start the app and then send requests to it? This works, too. But then somebody has to start it, choose a free port, clean up afterward, and the clock cannot be turned. With the factory, the test is a normal test: press a button, and everything is there, and a moment later, everything is gone.
:::

::: mistakes
- **Replacing the repository “so that it is quicker”.** Then the gap to the database is no longer tested. This is what you came for.
- **Using the real settings**, and sending 300 real e-mails.
- **One app for each test.** Starting takes time. One for each class is a good measure.
:::

## Quick check

{{ask ch18-2}}

## Explain it yourself

{{tell ch18-2}}
