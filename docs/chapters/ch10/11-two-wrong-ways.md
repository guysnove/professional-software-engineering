---
chapter: 10
lesson: 11
needs:
  - "10.4 a factory can hide a difficult recipe"
  - "10.6 decorators around a call"
---

# Case study: two wrong ways and a factory

Programs often talk to other programs through the web. In .NET, the class for this is `HttpClient`. For years, there were two obvious ways to use it, and each of them caused trouble in real systems. The problem was not that people were careless. The class looked simpler than it was.

## The first way: a new one each time

```csharp
using var client = new HttpClient();
string answer = await client.GetStringAsync(address);
```

It looks exemplary. But behind each `HttpClient` is a connection through a *socket*, a kind of numbered door of the computer. When you throw the client away, the door is not free at once. The system keeps it for some time. With many requests each second, all doors are soon taken, and the program cannot reach anybody any more. This is called *socket exhaustion*.

## The second way: one for all time

So people were told: create one, and use it forever. The doors were safe. But now a connection could stay open for days. The name of a service, such as `api.example.com`, is translated into the number of a computer by a directory called *DNS*. If the service moves to another computer, the directory changes. A connection that stays open does not ask again.

{{sim doors10}}

## The answer

In 2018, .NET Core 2.1 brought `IHttpClientFactory`:

```csharp
builder.Services.AddHttpClient<WeatherService>();
```

- It is a **factory**. You may ask for a new client each time. Clients are cheap.
- What is expensive, the part with the connections, comes from a *pool* and is used again.
- Each of these parts is retired after some time, by default after two minutes. So the directory is asked again.
- Around each request, you can put **decorators**: try again, write a log, add a password.

::: rule Hide the dangerous part
If it is difficult to create something correctly, do not write instructions. Write a **factory** that hides the difficult part and hands out the easy one.
:::

Today there is a second good way. A single client whose connections have a limited life, `PooledConnectionLifetime`, solves both problems too. Microsoft describes both ways.

::: example What this means for TaskFlow
If TaskFlow gets a channel for the chat of the team, the channel sends a web request. It will use `AddHttpClient`, and not `new HttpClient()`.
:::

::: why
What can you learn from this for your own classes? The shape of a class is a promise. `HttpClient` can be thrown away with `using`, so everybody threw it away. If many clever people use something wrongly, it is a mistake in the design, and not in the people.
:::

::: mistakes
- **Testing with one request.** Both wrong ways work perfectly then. The trouble begins with many requests, or after days.
- **Believing that an old rule is still right.** “One client forever” was good advice against one problem, and the cause of another.
:::

## Quick check

{{ask ch10-11}}

## Explain it yourself

{{tell ch10-11}}

## Sources

- Microsoft Learn, [Guidelines for using HttpClient](https://learn.microsoft.com/en-us/dotnet/fundamentals/networking/http/httpclient-guidelines).
- Microsoft Learn, [Use IHttpClientFactory to implement resilient HTTP requests](https://learn.microsoft.com/en-us/dotnet/architecture/microservices/implement-resilient-applications/use-httpclientfactory-to-implement-resilient-http-requests).
