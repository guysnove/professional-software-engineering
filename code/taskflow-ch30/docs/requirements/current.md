# What TaskFlow does today

One line for each requirement. A number is never changed and never used again.
FR = what TaskFlow does. NFR = how well it does it. `dotnet run tools/trace.cs` shows which tests belong to which line.

| Id | Requirement | From |
|---|---|---|
| FR-ACC-1 | A visitor who is not signed in is sent to the sign-in page. | Book 1, chapter 25 |
| FR-ACC-2 | The first account becomes the administrator. Each e-mail address has one account, whatever its capitals. | Book 1, chapter 25 |
| FR-ACC-3 | The administrator sees a list of all accounts with the number of their tasks. Nobody else does. | Book 1, chapter 25 |
| FR-TASK-1 | A task has a title of 3 to 80 characters and the priority High, Medium or Low. Otherwise the form says what is wrong. | Book 1, chapter 19 |
| FR-PRIO-1 | The list shows and sorts an overdue task as High, and a task that is due today or tomorrow one level higher than chosen, with the reason. Finished tasks are not raised, and the chosen priority stays stored. | Book 2, chapter 19 |
| FR-TASK-2 | A user sees and changes only their own tasks. | Book 1, chapter 25 |
| FR-TASK-3 | A new task cannot be due in the past. This holds for the form and for the API. | Book 1, chapter 19; Book 2, chapter 8 |
| FR-TASK-4 | A new task cannot be due more than five years from now. This holds for the form and for the API. | Book 2, chapter 8 |
| FR-EDIT-1 | A task can be edited. If somebody else saved it in the meantime, nothing is overwritten without asking. | Book 1, chapter 24 |
| FR-LIST-1 | The list can show all or only open tasks, one project, and three orders. Finished tasks come last. | Book 1, chapter 17; Book 2, chapter 9 |
| FR-LIST-2 | The list can show only the overdue tasks. A task that is due today is not overdue yet. | Book 2, chapter 21 |
| FR-ACC-4 | An administrator sees the e-mails that were given up, with the reason and without the address, and can try them again. | Book 2, chapter 29 |
| FR-LIST-3 | The list shows 50 tasks at a time. The numbers above it count all. | Book 2, chapter 26 |
| FR-DUE-1 | A task is overdue if it is open and its due date is before today. It is due soon if it is due today or within the next N days (N is 2). | Book 1, chapter 28 |
| FR-STEP-1 | A task can have a checklist, and the list shows how many steps are done. | Book 1, chapter 30 |
| FR-DUP-1 | Adding a title that an open task already has shows a warning first. The user decides. | Book 2, chapter 2 |
| FR-FIND-1 | The search shows the tasks whose title contains each searched word as a whole word. | Book 2, chapter 3 |
| FR-DEP-1 | A task can wait for other tasks. A pair that would close a circle is refused, and the circle is shown. This holds for two requests in the same moment, too. | Book 2, chapters 4 and 14 |
| FR-NOTE-2 | A user gets one notification for each due date, at the earliest 2 calendar days before a task of theirs is due. | Book 2, chapter 10 |
| FR-NOTE-3 | A user can see their notifications and mark them as read. | Book 2, chapter 10 |
| FR-NOTE-4 | A user can choose to get notifications by e-mail as well. | Book 2, chapter 10 |
| FR-NOTE-5 | When a user finishes a task, they get a notification for each task that waited for it and can start now. | Book 2, chapter 10 |
| NFR-NOTE-2 | An e-mail is not lost, also if the mail server is gone for an hour or TaskFlow stops. It is tried up to 8 times, with growing pauses, and in rare cases it may come twice. The notification in TaskFlow appears in any case. | Book 2, chapters 10 and 28 |
| NFR-NOTE-3 | A notification contains the title of the task and a link, and nothing else about it. | Book 2, chapter 10 |
| NFR-NOTE-4 | An e-mail that takes too long gets another try later, and the next one is sent. When TaskFlow stops, the background jobs stop too, and what is waiting is sent after the next start. | Book 2, chapters 16 and 28 |
| NFR-DATA-1 | Saved answers are deleted after a day, and sent e-mails after 30 days. | Book 2, chapter 28 |
| NFR-SEC-1 | Passwords are never stored as typed. After five wrong passwords, the account is locked for five minutes. | Book 1, chapter 25 |
| NFR-SEC-2 | Each page is sent with the security headers, and each change needs an anti-forgery token. | Book 1, chapter 29 |
| NFR-SEC-3 | The API limits the number of requests for each user. | Book 1, chapter 29 |
| NFR-SEC-4 | From one address, at most 5 tries to sign in or register are accepted in a minute. | Book 1, chapter 30 |
| NFR-SEC-5 | Texts from outside are never carried out and contain no control characters. The log contains numbers, and no texts of users. Tasks of others do not exist for a user. | Book 2, chapter 20 |
| NFR-SEC-6 | There are no passwords in the files of the project. A package with a known security hole stops the build. | Book 2, chapter 20 |
| NFR-OPS-1 | `/health` answers “Healthy” when the app and its database work. | Book 1, chapter 30 |
| NFR-OPS-2 | `/health/details` says whether the e-mails get out. Only somebody with the key sees it. It never makes `/health` unhealthy. | Book 2, chapter 29 |
| NFR-OPS-3 | TaskFlow counts finished tasks, e-mails by outcome, and the queries of each request. No number contains a name, an address or a title. | Book 2, chapter 29 |
| NFR-OPS-4 | A backup can be made while TaskFlow is running. It contains the database and the keys, and TaskFlow starts with it. | Book 2, chapter 30 |
| NFR-SPEED-1 | The page “New task” takes about as long with 8,000 tasks as with 100. | Book 2, chapter 5 |
| NFR-SPEED-2 | The numbers in the menu are counted with an index for user and date. | Book 2, chapter 14 |
| NFR-SPEED-3 | Finishing a task takes less than one second, whatever the mail server does. | Book 2, chapter 16 |
| NFR-SPEED-4 | For a user with 2,000 tasks, 95 of 100 answers of the list come within 100 milliseconds, with 5 users without a pause, on our measuring computer (`docs/performance.md`). The steps of a page are counted with one query. | Book 2, chapter 26 |
| NFR-SPEED-5 | The numbers in the menu are right at once after a change in TaskFlow, and after at most 30 seconds if something else has changed the tasks. | Book 2, chapter 27 |
| FR-API-1 | Programs can get the tasks page by page, and only the open or only the finished ones. Without parameters, all tasks come, as before. | Book 2, chapter 15 |
| FR-API-2 | A program can send a request for a new task again with the same key. It gets the same answer, and there is one task. | Book 2, chapter 15 |
| NFR-API-1 | The API does not change unless a person has approved the change. | Book 2, chapter 15 |
| NFR-API-2 | Each error of the API is a problem document with the right status. | Book 2, chapter 15 |
