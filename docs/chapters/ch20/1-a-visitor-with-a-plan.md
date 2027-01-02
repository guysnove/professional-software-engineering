---
chapter: 20
lesson: 1
needs:
  - "17.11 test that it says no"
---

# A visitor with a plan

A new house. The architect shows a friend around: “Here is the kitchen, here is the terrace, and look at this light!” The next day, a burglar walks past. He sees no light. He sees a window without a lock, a ladder behind the garage, and mail for three weeks in the box. It is the same house.

## Three things to protect

| | It means | It is broken if |
|---|---|---|
| **Confidential** | Only the right people can read it | Ben reads Ana’s notes |
| **Correct** | Only the right people can change it | Somebody else marks Ana’s tasks as done |
| **Available** | It is there when it is needed | A flood of requests brings it to a stop |

Each hole in this chapter breaks at least one of the three.

::: rule Never trust what comes in
Everything that comes from outside may be invented: fields, addresses, cookies, headers, files. Check it **on the server**, where it comes in.
:::

A form with a hidden field is a hint for friendly people. So is a button that is switched off. An attacker does not see your form at all. He writes the request by hand.

{{sim burglar}}

## Five good habits

1. **As few rights as possible.** Whoever only reads does not need the right to delete. This holds for people and for programs.
2. **Several walls.** If one of them falls, the next one stands.
3. **Closed from the beginning.** Whoever forgets something should have a closed door, and not an open one.
4. **If something goes wrong, say no.**
5. **As few doors as possible.** What does not exist cannot be broken into.

::: example In TaskFlow
Each page demands that you are signed in, unless it is opened on purpose (habit 3). You have seen this line in the C# book. If somebody adds a page tomorrow and forgets about it, it is closed. In this chapter, a test is added that lists all open doors: `Home`, `Account` and `/health`. No more.
:::

::: why
“Who would want to attack *us*?” Nobody in particular. Programs walk through the whole Internet day and night and try each door. They do not ask whether you are interesting. They look for known holes, passwords that are reused, and computers that can be used for something else. Your small site is good enough for this.
:::

::: mistakes
- **“We will take care of security before the release.”** Then the foundation is already there.
- **Hiding in place of locking:** “Nobody knows this address.” Until somebody does.
- **Building your own encryption.** Take what experts have built and others have tested for years.
:::

## Quick check

{{ask ch20-1}}

## Explain it yourself

{{tell ch20-1}}
