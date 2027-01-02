---
chapter: 20
---

# Practice for chapter 20

This time, the tests are not friendly.
{ .lead }

Your work is saved in this browser.

## Four programs { #programs }

{{exercise encode-it}}

{{exercise safe-return}}

{{exercise mask-it}}

{{exercise who-may}}

## Find the holes { #holes }

```csharp
[HttpGet("/invoices/delete/{id}")]
public IActionResult Delete(int id, string reason)
{
    var invoice = _db.Invoices.Find(id);
    _db.Database.ExecuteSqlRaw($"INSERT INTO Log VALUES ('{reason}')");
    _db.Invoices.Remove(invoice);
    _db.SaveChanges();
    return Content($"<p>Deleted: {invoice.Customer} ({reason})</p>", "text/html");
}
```

<details class="answer" markdown="1">
<summary>Show what we found</summary>

1. It deletes with a `GET`. A link or a picture is enough, and there is no anti-forgery token.
2. Nobody asks whose invoice it is, or whether this person may delete.
3. `reason` is pasted into SQL: injection.
4. `reason` and the name of the customer are pasted into the page: a script would run.
5. If there is no such invoice, `invoice` is `null`, and the error page may give away more than it should.
6. And by the way: may invoices be deleted at all?
</details>

## A new border { #border }

TaskFlow should be able to show a picture for each task. People upload it from their computer. Answer question 2: what can go wrong?

<details class="answer" markdown="1">
<summary>Show some possible answers</summary>

- The file is no picture, but a page with a script, and the browser runs it.
- It is called `../../appsettings.json`, and overwrites something.
- It is 4 gigabytes large. Or somebody uploads 100,000 small ones.
- Ben opens Ana’s picture, because its address is easy to guess.
- The picture contains the place where it was taken.
- The library that makes it smaller has a hole.
- The disk is full, and with it, the database stops, too.

And what do we do about it? A limit for the size and the number, a name of our own, only certain types (checked by the content, and not by the name), a check of the owner for each picture, and making it smaller in the background, without the information about the place.
</details>

## A key in the repository { #key }

On Friday at 5 p.m., you notice that the key for the payment service has been in the public repository since this morning. What do you do, in which order?

<details class="answer" markdown="1">
<summary>Show one possible answer</summary>

1. At the payment service, create a new key, enter it on the server, and **lock the old one**. Now.
2. Tell the others in the team. This is no time for being ashamed.
3. Look at the payment service whether the old key was used today, by whom, and for what.
4. Take the key out of the code, and put it where it belongs.
5. Next week: how did it get there, and which net would have stopped it? Secret scanning that refuses the push, for example.

Deleting the commit is not on the list. It does not help any more.
</details>
