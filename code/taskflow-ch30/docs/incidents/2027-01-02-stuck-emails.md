# Exercise: e-mails are stuck

**This was an exercise**, on our own computer. Nobody was affected. To make it quick, TaskFlow gave up after 3 tries with short pauses, and the guard looked each 2 seconds.

**In short:** With a wrong port for the mail server, a reminder could not be sent. TaskFlow itself went on working. The guard reported it at the moment the e-mail was given up. After the repair, it was sent. Nothing was lost.

## What people would have noticed

Who waits for an e-mail gets none. The notification on the page was there. Everything else worked.

## The course of events

| Time | What happened |
|---|---|
| 12:40:41 | TaskFlow is started with the port 2525, where nobody is listening |
| 12:40:44 | In the log: “attempt 1 failed (Failure sending mail. <- Connection refused)” |
| 12:40:52 | After the third try: “given up”. In the same second, the guard says: “A-4, tomorrow: e-mails are stuck” |
| 12:40:59 | `/health` says `Healthy`, `/health/details` says `Degraded`. At `/admin/emails`, there is the reason |
| 12:41:00 | The right setting, and a new start. Then a click on “Try all again” |
| 12:41:06 | The guard says: “over: the e-mails get out again”. One e-mail has been sent |

## Why?

- The e-mail was given up, because nobody was listening on this port.
- The port was wrong, because a setting had been changed.
- It reached the server, because TaskFlow checks at the start whether the port is a number from 1 to 65535, but **not whether somebody is there**.

## What went well, and what did not

- Well: nobody had to look into the log. The guard came by itself.
- Well: the reason was on the page, with the cause inside (“Connection refused”). A day earlier, it would only have said “Failure sending mail.”
- Not well: with the real settings (8 tries), it takes an hour until the alarm comes. For an hour, nobody knows anything.

## What we change

| What | Who | Until |
|---|---|---|
| After a change of the mail settings: send one e-mail to ourselves, and wait until it is there | we | With the next delivery |
| Think about whether A-4 should come when the same e-mail has failed 4 times | we | After a month, when we know how often this happens by chance |
