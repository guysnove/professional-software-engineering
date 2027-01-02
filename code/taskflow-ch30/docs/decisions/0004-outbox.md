# 4. E-mails wait in the database

Status: accepted (book 2, chapter 28)

## Situation

E-mails waited in the memory. If TaskFlow stopped, or the mail server was gone for more than a few seconds, they were lost (D-9).
And between “the task is done” and “the message is written”, TaskFlow could stop as well.

## Decision

An *outbox*: an e-mail is a row in our database, written in the same transaction as the change that it talks about.
A job sends the rows, with up to 8 tries and growing pauses. Each one is sent **at least once**.

## What follows

- Nothing is lost if TaskFlow or the mail server stops.
- In rare cases, an e-mail comes twice: if TaskFlow stops in the short moment after sending and before writing it down. We accept this.
- An e-mail leaves up to 5 seconds later than before.
- What could not be sent is in the table, with the reason. The administrator sees it at `/admin/emails`, and the guard reports it (chapter 29).
- It still is **one** program.

## What we did not choose

- **A message queue such as RabbitMQ.** One more server, for a few e-mails a day. And the gap between our database and the queue would still be there.
- **A separate service for notifications.** Then the call to it is a journey that can fail, too.
