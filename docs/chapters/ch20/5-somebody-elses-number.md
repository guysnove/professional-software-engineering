---
chapter: 20
lesson: 5
needs:
  - "15.3 404 for foreign tasks"
  - "18.3 who may do this?"
---

# Somebody else’s number

In a hotel, you show your key card at the entrance. It lights up green: you are a guest. Then you go to the third floor and try the door of room 312. It opens. Your room is 207. Nobody has ever checked whether the card belongs to *this* door.

## Counting up

{{code 20/Notes/Program.cs 1-10}}

{{output notes}}

Ben is signed in. This was checked. But the careless version forgets to ask: **whose** note is it? He needs no tool for this. He changes the number in the address.

::: rule Two different questions
**Who are you?** This is asked once, when signing in. **May *you* do *this* with *this thing*?** This must be asked each time, for each thing.
:::

The second question is forgotten more often than anything else. On the list of the OWASP foundation with the ten greatest risks for web programs, it stands in first place, in the edition from 2025 as in the one before.

{{sim hotel}}

## What helps

**Ask the question in one place.** In TaskFlow, each query begins with `MyTasks()`, and only then does it look for the number. Whoever writes a new query would have to go *around* it to forget it.

**Closed from the beginning.** Each page needs somebody who is signed in, unless it is opened on purpose.

**Test it as somebody else.** For each address with a number: Ana creates it, Ben tries it, and gets a 404. Our new test does this with six addresses.

## Fields that nobody has asked for

There is a second variant. The form sends `title` and `priority`. An attacker sends along `"userId": 1, "done": true, "isAdmin": true`. If your program fills *its own class* with it, it takes over everything (15.4). TaskFlow has a class for the input, which simply does not have these fields. And whose task it is comes from the sign-in, and never from the request.

::: example Random numbers in place of 1, 2, 3?
With a `Guid` in place of a number, nobody can count up. This helps, as a second wall. But addresses get around: in e-mails, in logs, in screenshots. Without the check, whoever has the address is inside.
:::

::: why
Why does this happen to experienced teams, too? Because you do not see anything. You test your page as Ana, with Ana’s tasks, and it works. For the mistake to show up, somebody has to do what no friendly user does. This is why you need the test with Ben, and why it belongs to each new page.
:::

::: mistakes
- **Hiding the button** and not protecting the address behind it.
- **Checking when showing, and not when changing.** The page for editing is closed, and the request that saves goes through.
- **403 in place of 404.** It confirms that there is something (15.3).
:::

## Quick check

{{ask ch20-5}}

## Explain it yourself

{{tell ch20-5}}

## Source

- OWASP, [Top 10:2025](https://owasp.org/Top10/2025/0x00_2025-Introduction/).
