---
chapter: 18
lesson: 6
needs:
  - "18.2 replace a service"
  - "17.11 test that it says no"
---

# Signing in, the real way and the short way

In a large office building, everybody passes the reception with an ID card. The craftsmen who work on the inside get a side entrance, so that they do not have to queue forty times a day. This is sensible, as long as two things hold: somebody regularly checks the reception. And nobody forgets to close the side entrance in the evening.

## Two ways

**The real way:** the test fills in the form for signing in, gets a cookie, and sends it along. It tests the sign-in, too, but costs time in each test.

**The short way:** in the test, a small class says “this request comes from Ana”, without a password.

```csharp
// Only in the test project!
builder.ConfigureTestServices(services => services
    .AddAuthentication("Test")
    .AddScheme<AuthenticationSchemeOptions, SignedInAsHeaderSays>("Test", _ => { }));
```

::: rule The side entrance
A short way for signing in belongs **only** into the test project. And some tests must take the **real** way, or nobody notices when it is broken.
:::

{{sim sideentrance}}

## What we do in TaskFlow

We take the real way each time. Registering takes only a fraction of a second, and our tests are few enough. If there were a thousand, we would think about the short way.

This is a trade-off, and no law. Measure first.

## The protection that stood in our way

When we wrote the first tests for the API, each request got a 400. Why? The API accepts the cookie. A browser sends the cookie along each time, even if the request comes from a strange web page. So TaskFlow demands a second proof, the anti-forgery token (C# book, Chapter 29). The test had forgotten it.

The app was right, and the test was wrong. A large test meets **all** layers, including those that you have forgotten.

::: example Who is allowed to do what?
| Visitor | `/tasks/new` | `/api/tasks` | `/admin` |
|---|---|---|---|
| Nobody | To the sign-in | 401 | To the sign-in |
| Ana | The form | Her tasks | 403 |
| The administrator | The form | His tasks | The list |

Such a table makes a good `[Theory]`. And it shows at once if somebody adds an address and forgets the lock.
:::

::: why
Why is a side entrance in the program itself so dangerous, if you only open it “in Development”? Because it then depends on a single setting. Somebody copies the settings to the server, and everybody can be the administrator with a line in the request. What is not in the delivered program cannot be opened by mistake.
:::

::: mistakes
- **A password in the code of the app**, “only for the tests”.
- **All tests through the side entrance.** Then the reception can be on fire, and all lights are green.
- **Switching off the protection in tests**, and then being surprised in production.
:::

## Quick check

{{ask ch18-6}}

## Explain it yourself

{{tell ch18-6}}
