---
chapter: 29
---

# Practice for chapter 29

Four small tools for whoever is on duty, and three things to think through.
{ .lead }

Your work is saved in this browser.

## Four programs { #programs }

{{exercise one-story}}

{{exercise budget-left}}

{{exercise down-and-up}}

{{exercise who-is-silent}}

## Which alarms? { #alarms }

You look after a small online shop. Which five messages would you set up? For each one: when exactly, does it wake somebody, and what is the first step?

<details class="answer" markdown="1">
<summary>Show one possible list</summary>

| Alarm | Wakes somebody? | First step |
|---|---|---|
| The start page does not answer twice in a row | Yes | Go back, if something was delivered |
| More than 5 of 100 payments fail, for 10 minutes | Yes | Is it the payment service? Look at its status page |
| **No order** for an hour, by day | Yes | Order something yourself |
| The nightly backup has not reported by 6 o’clock | No, in the morning | Look at the last lines of its log |
| The certificate runs out in less than 14 days | No | Renew it, and find out why this did not happen by itself |

The third one is the best. It finds mistakes that nobody has thought of, because it asks for the good news.
</details>

## Improve the lines { #lines }

What is wrong with these lines in the log, and how would you write them?

```csharp
logger.LogError("Something went wrong");
logger.LogInformation($"User {user.Email} signed in with {password}");
logger.LogError("Email failed, will try again");
```

<details class="answer" markdown="1">
<summary>Show our versions</summary>

```csharp
logger.LogError(e, "Saving order {OrderId} failed", order.Id);
logger.LogInformation("User {UserId} signed in", user.Id);
logger.LogWarning("E-mail {EmailId}: attempt {Attempt} failed. Next one at {Next:HH:mm:ss}", id, attempt, next);
```

- The first one did not say what, with which order, and why. The exception belongs in front.
- The second one contained a password. It must never be in a log, and the address is not necessary. And because of the `$`, one could not have searched for it, anyway.
- The third one is taken care of already, so it is a warning.
</details>

## An evening with a broken program { #exercise }

Plan an exercise for your team, or for yourself: break something on purpose in a trial system, and repair it with the instructions. What do you break? What do you write down?

<details class="answer" markdown="1">
<summary>Show some ideas</summary>

- Fill the disk. Enter a wrong password for the database. Let a certificate expire. Switch off the mail server.
- One person breaks it, and does not say what. The others only get the alarm, **if** there is one.
- Write down with the time: when did it break, when was it noticed, by whom, when was it all right again, and which step of the instructions was wrong or missing.
- Afterward, change **one** thing. And repeat it in three months.
</details>
