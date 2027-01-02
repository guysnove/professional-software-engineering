---
chapter: 23
lesson: 7
needs:
  - "1.6 reading strange code"
  - "23.1 reader and next step"
---

# From far and near

If you want to travel from Paris to Rome, you need a map of Europe. At the station in Rome, you need a map of the city. Nobody would draw both on **one** sheet: each little street of Rome, and next to it, very small, France. But in software projects, this is exactly the picture that hangs on the wall. Sixty boxes, a hundred arrows, and nobody looks at it.

## Zoom in

Simon Brown has made an idea out of this that is called *C4*. Each picture shows one level:

| Level | Shows | For whom |
|---|---|---|
| 1. The world around | The program as **one** box. Who uses it, and what does it need? | Everybody |
| 2. What is running | The app, the database, the mail server | Those who develop and operate it |
| 3. What is inside | The large parts of one of these boxes | Those who work on it |
| 4. The code | Classes | Hardly worth drawing. Look at the code |

{{fig ch23-world | In the middle TaskFlow. On the left a person with a browser and another program, on the right a mail server | Level 1: TaskFlow and the world. Three arrows, each with a word.}}

{{fig ch23-running | The browser talks to nginx, nginx to TaskFlow, and TaskFlow to the SQLite file and the mail server | Level 2: what runs on the server.}}

::: rule One picture, one question
Each picture answers **one** question, and the question stands above it. Each arrow has a word. If you need more than about ten boxes, make two pictures.
:::

{{sim zoomlevels}}

## Pictures made of text

Somebody has drawn a beautiful picture with a special program. Then she leaves the company. In the repository, there is a `.png`, and nobody can change it.

So write it down as text:

```text
flowchart LR
  person([Somebody with a browser]) -->|pages| taskflow[TaskFlow]
  program([Another program]) -->|JSON| taskflow
  taskflow -->|e-mails| mail[(A mail server)]
```

This is *Mermaid*. GitHub draws it by itself. Anybody can change it, and in the pull request, you see **which** arrow is new.

::: example A semicolon too many
Text can have typing mistakes. In the third picture of TaskFlow, it said at first: “The e-mail is sent later; Ana does not wait for it”. For Mermaid, a semicolon is the end of a command. Instead of the picture, GitHub would have shown an error. We noticed it because we had all pictures drawn once before we took them over. Try it out: change a picture, and look at it, just like with code.
:::

::: why
Why not draw everything automatically from the code? This exists, and the results usually show everything: each class, each line. What makes a picture good is what you **leave out**. A tool does not know what matters to your reader. You do.
:::

::: mistakes
- **Arrows without words.** Does it mean “calls”, “knows”, or “sends data to”?
- **Different colors without an explanation.**
- **Drawing what you wish for**, and not what is there. Or both, but then write it next to it.
:::

## Quick check

{{ask ch23-7}}

## Explain it yourself

{{tell ch23-7}}

## Source

- Simon Brown, [The C4 model for visualising software architecture](https://c4model.com/).
