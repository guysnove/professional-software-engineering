---
chapter: 20
lesson: 7
needs:
  - "20.1 as few rights as possible"
---

# Passwords and other secrets

There are two kinds of secrets in a house. The secret of your visitors: you only have to recognize whether somebody knows the right word. You do not need to know it yourself. And your own key: you have to be able to use it, so you need it, and must hide it well.

## The passwords of your users

Never store them. Store something from which you can **recognize** them: a *hash*, a fingerprint that cannot be calculated backward. But a simple fingerprint is not enough:

{{code 20/Salt/Program.cs 4-12}}

{{output salt}}

::: rule Three properties
A password is stored as a hash that is **one-way**, **salted** (with a random piece for each user) and **slow on purpose**.
:::

Why slow? A single user does not notice a tenth of a second. Somebody who has stolen the whole table wants to try billions of passwords. A quick hash such as SHA-256 in the program above allows him billions in a second with a good graphics card. So do **not** use it for passwords. ASP.NET Core brings along a slow one, `PasswordHasher`, and TaskFlow uses it.

{{sim thief}}

## Your own keys

The password for the mail server, the key for a payment service: you need them in plain text. So it only depends on **where** they are.

| Where | |
|---|---|
| In the code, or in `appsettings.json` | **Never.** Everybody who sees the code has it |
| On your computer | `dotnet user-secrets set "Email:Password" "…"`. It lies in your user folder, outside the project |
| On the server | In the environment, or in a file that only one account may read |
| In a large company | In a store for secrets, which notes each access and changes keys by itself |

And Git **never forgets**. If you commit a key today and delete it tomorrow, it is still in the history, and in each copy.

::: example If it has happened
1. **Change the key at once.** Make the old one worthless. Only this helps.
2. Look whether somebody has used it.
3. Then clean up.

Many begin with the third one, and delete the file. But programs search public code for keys all the time, and need only minutes.
:::

::: why
Why two answers to the same question, hash for one and hiding for the other? If you *check* something, you do not need to be able to read it. If you *use* something, you do. So ask for each secret first: do I need it, or do I only need to recognize it? And even better: do I need it at all?
:::

::: mistakes
- **“The password is encrypted.”** Then there is a key with which all can be read. Hash, and do not encrypt.
- **Sending the password by e-mail** if somebody has forgotten it. If you can do this, you have stored it wrongly.
- **The same key for testing and for the real thing.**
:::

## Quick check

{{ask ch20-7}}

## Explain it yourself

{{tell ch20-7}}
