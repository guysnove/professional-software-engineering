# The structure in three pictures

From far away to close up. The pictures are text (Mermaid), and GitHub draws them.

## 1. TaskFlow and the world

Who uses it, and what does it depend on?

```mermaid
flowchart LR
  person([Somebody with a browser]) -->|pages| taskflow[TaskFlow]
  program([Another program]) -->|JSON| taskflow
  taskflow -->|e-mails| mail[(A mail server)]
```

If the mail server is down, TaskFlow goes on working. Notifications appear on the page in any case.

## 2. What runs on the server

```mermaid
flowchart LR
  browser([Browser or program]) -->|HTTPS| proxy[nginx]
  proxy -->|HTTP, on the same computer| app[TaskFlow, one process]
  app --> db[(SQLite, one file)]
  app -->|SMTP| mail[(Mail server)]
```

It is a single process on purpose, also for the reminders and the e-mails. For a few hundred users, this is enough, and there is only one thing that can stop. When this changes: chapters 25 to 28.

## 3. What happens when a task is done

```mermaid
sequenceDiagram
  actor Ana
  participant C as TasksController
  participant U as CompleteTask
  participant R as Repository
  participant N as Notifier
  participant Q as Queue for e-mails
  Ana->>C: This task is done
  C->>U: Run(3)
  U->>R: Mark 3 as done, if it is Ana’s
  U->>N: Task 7 was waiting for it, and is ready now
  N->>Q: An e-mail, if Ana wants one
  C-->>Ana: The list
  Note over Q: The e-mail is sent later. Ana does not wait for it
```

The projects and folders, and who may use whom, are in [the structure of TaskFlow](design/modules.md). Tests compare that page with the code.
