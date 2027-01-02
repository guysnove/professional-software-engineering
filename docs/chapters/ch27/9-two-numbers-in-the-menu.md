---
chapter: 27
lesson: 9
needs:
  - "27.4 throw it away, and let it run out"
  - "10.6 a wrapper"
  - "26.8 measure before and after"
---

# TaskFlow: two numbers in the menu

At the top of each page of TaskFlow, it says: “2 overdue tasks · 1 due in the next 2 days”. Two numbers. They are counted on **each** page, for each click. And they change only when Ana adds or finishes something. Often asked, rarely changed: a good place for a note.

## A wrapper that remembers

The rest of TaskFlow is not supposed to know about it. So we put a wrapper around the class that talks to the database, as in Chapter 10. It looks the same from outside:

{{code taskflow-ch27/TaskFlow.Infrastructure/Caching/RememberedDueCounts.cs 15-26}}

And each change throws the note away:

{{code taskflow-ch27/TaskFlow.Infrastructure/Caching/RememberedDueCounts.cs 28-38}}

Remembering and forgetting are in the **same** class, a few lines apart. Whoever adds a new way of changing tasks here sees at once what he has to think of.

Notice three small things. In the name of the note, there is the **user**. In the note itself, there is the **day**: after midnight, “overdue” means something else. And with the setting 0, it remembers nothing at all.

## The tests are about forgetting

One test checks that the second page does not ask the database. The seven others: adding, editing, finishing and deleting throw the note away. Somebody else has his own. The note of yesterday does not count. And with 0, it is switched off.

## Has it brought anything?

This is what the 0 is good for. The same program, with and without. We measured twice by turns: without, with, without, with.

| Page | Without | With |
|---|---|---|
| Notifications (a small page) | 1,481 and 1,434 a second | 1,959 and 1,903 |
| The list (a large page) | 205 and 203 | 209 and 216 |
| Projects (a small page) | **1,396** and **720** | 1,055 and 992 |

Look closely.

- **Notifications:** about a third more, both times. We believe this.
- **The list:** nothing that we would bet on. Two small questions do not matter next to loading 2,000 tasks.
- **Projects:** the two measurements *without* differ by a factor of two! Something else was keeping the computer busy. Here, we know **nothing**. If we had measured only once, we could have “proved” anything we liked.

::: rule Measure twice by turns
Without, with, without, with. If the two “without” are far apart, the difference to “with” means nothing.
:::

{{sim noise}}

::: example Would we do it again?
Honestly: it was hardly necessary. Each page already took only a few milliseconds. We have got a third more on small pages, and have paid with 44 lines, eight tests, and a menu that may be old for 30 seconds. We leave it in, because it shows well how it is done, and because the menu is on each page. In a real project, a colleague might say in the review: “Do we need this?” It would be a good question.
:::

::: why
Why a wrapper, and not simply three lines in the class with the database? Then the class has two jobs, and you cannot test one without the other. With the wrapper, you can take it out again with one line, if it turns out not to be worth it. The old class has not changed at all. This is the best sign that the border between them was in the right place.
:::

::: mistakes
- **Measuring once, and being happy.**
- **Testing only the hit.**
- **The numbers of all users in one note.**
:::

## Quick check

{{ask ch27-9}}

## Explain it yourself

{{tell ch27-9}}
