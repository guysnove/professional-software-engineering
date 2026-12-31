---
chapter: 3
lesson: 9
needs:
  - "3.8 sets, and `IsSubsetOf`"
  - "2.9 how TaskFlow was changed in Chapter 2"
---

# TaskFlow learns to search

A user has 300 tasks and wants to find the one about the login. Scrolling is no fun. TaskFlow needs a search box. You know two ways to build it now, and the faster one is not the right one here.

## The way of the search engines

Think of the last pages of a paper book: a list of words, and for each word the page numbers. Somebody made this list once, and now every search is quick. An index in a program works in the same way.

::: rule Inverted index
An **inverted index** is a dictionary from each word to the list of items that contain this word.
:::

{{code 03/Index/Program.cs 1-32}}

{{output index}}

Line 32 returns a copy. Without it, line 8 would empty the index for everybody.

We measured both ways with 100,000 tasks, in one run on one computer:

| | One list | Index with dictionaries |
|---|---|---|
| Build it | nothing to do | 243 ms, and 23 MB of memory |
| Find 1,000 tasks by number | 169 ms | 0.2 ms |
| 20 searches for a word | 347 ms | 0.4 ms |

## Why TaskFlow does not use it

The index is much faster, *once it is there*. But look at how TaskFlow works. For each request, it loads the tasks of one user from the database and answers one search. It would build the index, use it once, and throw it away.

An index is worth its cost when many questions are asked about the same data. For one question and a few hundred tasks, one pass through the list is simpler and quicker.

If TaskFlow ever has to search millions of tasks, the index belongs in the database. That is a topic of Chapter 14.

::: why
There is another cost that the table does not show. When a task changes, the index must change too. If you forget it, the search finds things that are no longer there. Each copy of data brings the question: who keeps it up to date?
:::

## The rule, in one line of code

First the decision: a task matches if **every** word of the search is a **whole word** of its title. The order and the capitals do not matter.

Try it:

{{sim findtask}}

With sets, this rule is very short:

{{code taskflow-ch03/TaskFlow/Services/TaskSearch.cs 5-22}}

`Words` cuts a text into a set of words. The set ignores capitals and keeps each word once. Line 20 then says: keep the tasks for which all wanted words are among the words of the title.

The controller needs one more parameter and one change:

{{code taskflow-ch03/TaskFlow/Controllers/TasksController.cs 31-35}}

And the page gets a form. It uses `GET`, so the search is part of the address, such as `/tasks?q=login`. You can save it as a bookmark or send it to somebody.

{{code taskflow-ch03/TaskFlow/Views/Tasks/Index.cshtml 29-39}}

## A test that failed for a good reason

One test adds two tasks, “Fix login bug” and “Plan the budget”. Then it searches for “login”, and expects that the page does not contain “Plan the budget”. The first version of this test failed.

::: example Is the code wrong, or the test?
The search was right. But after you add a task, TaskFlow shows a message on the *next* page: “Added "Plan the budget".” The next page was the search result. So the words were there, but not in the list.

The test was wrong. The repair: open the task list once before searching, so that the message is used up.
:::

This is the rule from Chapter 2: first find out which of the two is wrong. Now everything passes, 54 tests from before and 13 new ones:

```text
Passed!  - Failed:     0, Passed:    67, Skipped:     0, Total:    67
```

**What is missing:** the search looks only at titles, only at whole words, and it does not put the best result first.

::: mistakes
- **Building the fastest solution for a question that is asked once.** Count the cost of building it too.
- **Showing “No tasks yet” when a search finds nothing.** The user has tasks. Say “No tasks match”.
- **Losing the search when the user sorts the list.** The links must carry the search with them.
:::

## Quick check

{{ask ch3-9}}

## Explain it yourself

{{tell ch3-9}}
