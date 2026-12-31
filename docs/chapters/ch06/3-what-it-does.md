---
chapter: 6
lesson: 3
needs:
  - "1.4 functional requirements"
  - "6.2 stakeholders"
---

# What the program does

“Users can manage teams.” Three developers read this sentence and nod. The first builds a page to create teams. The second also lets people rename and delete them. The third wonders who may remove a member, and asks nobody. All three did what was written. A requirement is good when all three would build the same thing.

## A cause and an effect

::: rule Functional requirement
A **functional requirement** describes something that the program does: when this happens, the program does that.
:::

“When a task is assigned to a user, that user gets a notification in TaskFlow.” Here is a cause, an effect, and the person who gets it. You can already imagine the test.

| Too weak | Better |
|---|---|
| Users can manage teams. | A user can create a team. *(And one line each for: invite, rename, remove, delete.)* |
| Notifications for tasks. | When a task is assigned to a user, that user gets a notification. |
| The program handles privacy. | Only the members of a team see its tasks. |
| Users can do reminders and e-mails. | Two sentences, one for each. |

## Six questions for each line

Read each requirement and ask:

1. **Needed:** Who needs it, and for what?
2. **Clear:** Could two people build two different things from it?
3. **Testable:** Which test would pass or fail?
4. **Single:** Is there an “and” or an “or”? Then split it.
5. **Possible:** Can we do it with our time, money and rules?
6. **Findable:** Does it have a number, a source and a priority?

This takes about a minute for each line, and it is one of the cheapest checks in the whole project.

{{sim good}}

## Give it a number

Requirements get an **id**, such as `FR-TEAM-2`. FR stands for “functional requirement”. The id does not change, and it is not used again, even if the requirement is deleted. Then a test, a discussion or an e-mail can point at it for years.

::: example A part of the list for Maya’s team
| Id | Requirement | Priority |
|---|---|---|
| FR-TEAM-1 | A user can create a team and invite registered users by e-mail address. | Must |
| FR-TEAM-2 | Members of a team see its tasks. Other users do not. | Must |
| FR-NOTE-1 | When a task is assigned to a user by somebody else, that user gets a notification. | Must |
| FR-CHAT-1 | Members of a team can chat. | Won’t |

Look at the last line. Somebody asked for a chat, and the answer was “not now”. It is in the list for exactly this reason. Otherwise the same discussion comes back next week.
:::

You can read the [whole document](https://github.com/guysnove/professional-software-engineering/blob/main/code/taskflow-ch06/docs/requirements/teams-and-notifications.md) in the code of this chapter.

::: why
Does FR-TEAM-1 not break rule 4? It says “create a team **and** invite”. We kept both together, because a team that nobody can join is of no use to anyone. But you could split it, and if one half is delayed, you should. The six questions are there to make you think, not to win an argument.
:::

::: mistakes
- **Topics in place of requirements.** “Notifications” is a heading.
- **“Etc.” and “and so on”.** Nobody can test them.
- **Describing the page.** “There is a blue button at the top” is design. What should the user be able to do?
:::

## Quick check

{{ask ch6-3}}

## Explain it yourself

{{tell ch6-3}}
