# What could go wrong?

Last looked at: Book 2, chapter 20. Look again when something new can be reached from outside.

## 1. What we protect

| What | Why |
|---|---|
| Titles, notes, searches | People write private things into their list of tasks |
| Accounts and passwords | Many people use the same password elsewhere |
| The role of the administrator | It sees all accounts |
| The keys for the cookies, the password of the mail server | Whoever has them can pretend to be somebody else |
| That TaskFlow answers at all | |

## 2. Where the outside begins

1. The Internet: everything that comes in, also addresses, cookies and headers
2. The proxy in front of TaskFlow: only it may say what the real address of the visitor is
3. The disk: database, keys, and logs, which others read, too
4. The mail server, and the e-mails that we send

## 3. What could happen, and what protects us

| Kind | Example | Protection | Checked by |
|---|---|---|---|
| Pretending to be somebody | Guessing passwords | Slow hash, lock after 5 tries, 5 tries a minute from one address | `AccountRulesTests`, `SignInRateLimitTests` |
| | A strange page sends a form in Ana's name | Anti-forgery token, cookie only for this site | `SiteTests`, `TheSignInCookie_…` |
| Changing something | `' OR 1=1 --` in the search | Entity Framework hands values over separately | `TheSearch_TreatsSqlAsText` |
| | `"userId": 1, "done": true` in the JSON | The input class has no such fields | `ExtraFields_AreIgnored` |
| Denying it | “That was not me” | The log says who did what, with numbers | `TheLog_…` |
| Reading something | `/tasks/17`, `/tasks/18` … | Each query begins with “my tasks” | `ForBen_AnasTaskDoesNotExist` |
| | Somebody reads the log | No texts of users in it | `TheLog_…` |
| Bringing it to a stop | Thousands of requests | Limits, pages, an upper limit for the queue | `RateLimitTests` |
| Getting more rights | Two first users in the same moment | One unit: look and save | `FirstAdministratorTests` |
| | A new page without a lock | Everything is locked unless it is opened on purpose | `WithoutSigningIn_OnlyThesePagesAreOpen` |

## 4. Findings of this review

| | Finding | How bad | Repaired |
|---|---|---|---|
| F-1 | Two people who register first, in the same moment, both become administrators | High, but only in the very first moment | Looking and saving are one unit |
| F-2 | Titles, names of projects and searches stood in the log | Medium | Only numbers |
| F-3 | A title could contain line breaks, and forge lines in the log | Medium | `PlainText` on all texts from outside |
| F-4 | The check for packages with known holes reported them, and never failed | Low today | `NuGetAudit` stops the build |
| F-5 | There was no safe place for the password of a mail server | Low today | User secrets, a file on the server, and a test |

## 5. What we accept

| What | Why | Look again |
|---|---|---|
| Registering tells whether an address has an account already | Otherwise, people would not understand why it does not work. The number of tries is limited | When registering needs a confirmation by e-mail |
| Somebody can lock Ana out for five minutes by typing wrong passwords | Guessing would be worse | With a second factor |
| No second factor | Effort | Before TaskFlow is used by a company |
