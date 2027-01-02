---
chapter: 20
lesson: 6
needs:
  - "18.6 the protection that stood in our way"
---

# The browser is loyal, also to the wrong person

You have a loyal assistant. Whenever he brings a letter to the bank, he shows your ID card, without being asked. One day, a stranger hands him a letter: “Transfer 500 euros.” He takes it to the bank, shows your ID card, and the bank obeys. He did nothing wrong. He always does it like this.

## A form from a strange page

Your browser does exactly this. With each request to TaskFlow, it sends the cookie along, no matter **which page** has started the request. Ana is signed in, and in another window, she opens a page with cat pictures. In it is an invisible form that sends itself:

```html
<form action="https://taskflow.example/tasks/17/delete" method="post"> … </form>
```

TaskFlow sees a valid cookie and deletes the task. This is called *cross-site request forgery*, CSRF.

::: rule A second proof
For each request that **changes** something, demand a proof that the strange page cannot have: a secret that is only in **your** form.
:::

TaskFlow has two walls here:

1. The **anti-forgery token**: a random piece of text, hidden in each form, and checked with each change. The page with the cats cannot read it.
2. The cookie is marked as `SameSite=Lax`. Then the browser does not send it along if a strange page sends a form.

{{sim assistant}}

## Three words on the cookie

| Mark | What the browser does then |
|---|---|
| `HttpOnly` | No script can read the cookie |
| `Secure` | It travels only over HTTPS, and not readable through the café network |
| `SameSite=Lax` | It is not sent along with forms of other sites |

ASP.NET Core sets the first and the third one by itself, and the second one if the page comes over HTTPS. A new test looks whether all three are there.

## “And then back to …”

After signing in, TaskFlow sends you back to where you wanted to go: `/account/signin?returnUrl=/tasks/3`. What if somebody sends Ana a link with `returnUrl=https://taskfl0w.example`? It begins with the real address, so she trusts it. She signs in, and lands on a copy that says: “Wrong password, please try again.”

So follow only addresses on your **own** site. And watch out for tricks: `//evil.example` begins with a slash, and is still a strange site. .NET has a ready-made check for it: `Url.IsLocalUrl(…)`.

::: example Why does changing something by GET make it worse?
A `GET` does not even need a form. A picture is enough: `<img src="https://…/tasks/17/delete">`. The browser wants to load the picture, and the task is gone. Another reason for the rule from Chapter 15: a `GET` changes nothing.
:::

::: why
Is `SameSite` not enough by itself? It helps a lot. But it depends on the browser, and there are exceptions, for example between two addresses below the same domain. The token depends only on you. Together, they are two walls of different kinds.
:::

::: mistakes
- **Switching off the token**, because a test or a program gets a 400. The program should send it along.
- **The sign-in cookie for an API** that anybody may call, without a second proof.
- **Building your own check** for addresses, with `StartsWith("/")`.
:::

## Quick check

{{ask ch20-6}}

## Explain it yourself

{{tell ch20-6}}
