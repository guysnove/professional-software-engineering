# What TaskFlow does today

One line for each requirement. A number is never changed and never used again.
FR = what TaskFlow does. NFR = how well it does it. `dotnet run tools/trace.cs` shows which tests belong to which line.

| Id | Requirement | From |
|---|---|---|
| FR-ACC-1 | A visitor who is not signed in is sent to the sign-in page. | Book 1, chapter 25 |
| FR-ACC-2 | The first account becomes the administrator. Each e-mail address has one account, whatever its capitals. | Book 1, chapter 25 |
| FR-TASK-1 | A task has a title of 3 to 80 characters and the priority High, Medium or Low. Otherwise the form says what is wrong. | Book 1, chapter 19 |
| FR-TASK-2 | A user sees and changes only their own tasks. | Book 1, chapter 25 |
| FR-TASK-3 | A new task cannot be due in the past. This holds for the form and for the API. | Book 1, chapter 19; Book 2, chapter 8 |
| FR-TASK-4 | A new task cannot be due more than five years from now. This holds for the form and for the API. | Book 2, chapter 8 |
| FR-EDIT-1 | A task can be edited. If somebody else saved it in the meantime, nothing is overwritten without asking. | Book 1, chapter 24 |
| FR-LIST-1 | The list can show all or only open tasks, one project, and three orders. Finished tasks come last. | Book 1, chapter 17; Book 2, chapter 9 |
| FR-DUE-1 | A task is overdue if it is open and its due date is before today. It is due soon if it is due today or within the next N days (N is 2). | Book 1, chapter 28 |
| FR-STEP-1 | A task can have a checklist, and the list shows how many steps are done. | Book 1, chapter 30 |
| FR-DUP-1 | Adding a title that an open task already has shows a warning first. The user decides. | Book 2, chapter 2 |
| FR-FIND-1 | The search shows the tasks whose title contains each searched word as a whole word. | Book 2, chapter 3 |
| FR-DEP-1 | A task can wait for other tasks. A pair that would close a circle is refused, and the circle is shown. | Book 2, chapter 4 |
| NFR-SEC-1 | Passwords are never stored as typed. After five wrong passwords, the account is locked for five minutes. | Book 1, chapter 25 |
| NFR-SEC-2 | Each page is sent with the security headers, and each change needs an anti-forgery token. | Book 1, chapter 29 |
| NFR-SEC-3 | The API limits the number of requests for each user. | Book 1, chapter 29 |
| NFR-SEC-4 | From one address, at most 5 tries to sign in or register are accepted in a minute. | Book 1, chapter 30 |
| NFR-OPS-1 | `/health` answers “Healthy” when the app and its database work. | Book 1, chapter 30 |
| NFR-SPEED-1 | The page “New task” takes about as long with 8,000 tasks as with 100. | Book 2, chapter 5 |
