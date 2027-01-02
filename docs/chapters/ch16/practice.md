---
chapter: 16
---

# Practice for chapter 16

Mistakes, pauses, races, and a worker that does not give up.
{ .lead }

Your work is saved in this browser.

## Four programs { #programs }

{{exercise what-now}}

{{exercise longer-pauses}}

{{exercise one-jar}}

{{exercise go-on}}

## What is wrong here? { #wrong }

```csharp
public async void Order(Cart cart)
{
    try
    {
        _payment.PayAsync(cart.Total);
        await _store.SaveAsync(cart);
        _mail.SendAsync(cart.Email).Wait();
    }
    catch (Exception) { }
}
```

<details class="answer" markdown="1">
<summary>Show what we found</summary>

1. `async void`: nobody can wait for it or learn that it failed.
2. `PayAsync` without `await`: the order is saved even if the payment fails. This is the worst one.
3. `.Wait()` blocks a thread, and the order hangs on the mail server.
4. The empty `catch` hides everything else.
5. There is no `CancellationToken`, and no time limit.
6. Paying and saving are no unit. What if saving fails after the payment? (14.9, and a key as in 15.7)
</details>

## Which limit? { #limit }

A page shows the weather. The weather service usually answers in 0.2 seconds, and on bad days in 0.9. In one of a thousand cases, it does not answer at all. How do you proceed?

<details class="answer" markdown="1">
<summary>Show one possible answer</summary>

A limit of about 1.5 seconds, as a token that is handed to the call. At most one more try, because somebody is waiting. And a plan: show the last weather with its time, or leave out the box. The rest of the page does not wait: load the weather side by side with the other parts. And write down how often the limit strikes.
</details>

## Into the background? { #background }

Which of these would you move into a queue, and what may wait in memory?

1. Make a picture smaller after the upload
2. Check whether the password is right
3. Create an invoice and send it
4. Count the visitors of a page

<details class="answer" markdown="1">
<summary>Show one possible answer</summary>

1. Yes, in memory is possible, if you can find pictures without a small version later and do them again.
2. No. The user has to know the result now.
3. Yes, but not in memory. An invoice must not disappear. Write it down in the database first.
4. Yes, in memory. If a few are missing, nobody is harmed.
</details>
