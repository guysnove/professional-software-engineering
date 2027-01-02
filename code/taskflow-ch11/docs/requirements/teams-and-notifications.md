# Teams and notifications

Status: analyzed. The notifications are built (chapter 10), the teams are not. Brightside is an invented design studio with five people.

## 1. The problem

Work falls through the cracks. Last month, two dates that were promised to clients were missed, both while somebody was on vacation. The team lead cannot see who works on what.

**Goal:** fewer missed dates on shared work.
**We know that it worked when:** for three months, no date was missed because somebody did not know about it.

## 2. The people

| Who | What they want |
|---|---|
| Maya, team lead | See who works on what, and move work when somebody is away |
| Sam and three others, team members | Know what is theirs. Few interruptions |
| The studio owner, who pays | Client work stays private |
| The clients | Their dates are kept. They never open TaskFlow |
| We, who run TaskFlow | Few support questions. E-mails that arrive |

## 3. Requirements

| Id | Requirement | Priority |
|---|---|---|
| FR-TEAM-1 | A user can create a team and invite registered users by e-mail address. | Must |
| FR-TEAM-2 | Members of a team see its tasks. Other users do not. | Must |
| FR-TEAM-3 | A member can assign a team task to a member of the same team. | Must |
| FR-TEAM-4 | The team lead sees the open tasks, grouped by person. | Should |
| FR-NOTE-1 | When a task is assigned to a user by somebody else, that user gets a notification in TaskFlow. | Must |
| FR-NOTE-2 | A user gets one notification for each due date, 2 calendar days before a task of theirs is due. | Must |
| FR-NOTE-3 | A user can see their notifications and mark them as read. | Must |
| FR-NOTE-4 | A user can choose to get notifications by e-mail as well. | Could |
| FR-NOTE-5 | When a user finishes a task, they get a notification for each task that waited for it and can start now. | Should |
| FR-CHAT-1 | Members of a team can chat. | Won't |
| NFR-NOTE-1 | 95 of 100 notifications are visible within one minute after the assignment. | Should |
| NFR-NOTE-2 | If sending an e-mail fails, TaskFlow tries again up to 3 times. The notification in TaskFlow appears in any case. | Must |
| NFR-NOTE-3 | A notification contains the title of the task and a link, and nothing else about it. | Must |
| NFR-PRIV-1 | A user who is not a member gets the answer 404 for each address of a team. | Must |

## 4. Questions and answers

| Question | Answer | From |
|---|---|---|
| “Notify me about everything”: each change? | No. Only when a task becomes mine, and before it is due. | Maya |
| “Instant”: how fast? | Within a minute is fine. | Maya |
| Do weekends count for the 2 days? | Yes, calendar days, as in FR-DUE-1. | Maya |
| Who is notified if I assign a task to myself? | Nobody. | Sam |
| May a task belong to two teams? | No. | Maya |

## 5. Not in this release

Chat, comments, messages to the phone, and rights for single tasks. A new wish gets an id and goes on the list. It comes into this release only if something of about the same size leaves.

## 6. Changes to this document

| When | What | Why |
|---|---|---|
| Chapter 10 | FR-NOTE-5, NFR-NOTE-2 and NFR-NOTE-3 are new | Tasks can wait for other tasks since chapter 4. The studio owner wants client work to stay private |
| Chapter 10 | FR-NOTE-1 waits | It needs teams |
