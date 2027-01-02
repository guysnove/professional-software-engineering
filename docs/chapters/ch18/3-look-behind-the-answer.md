---
chapter: 18
lesson: 3
needs:
  - "18.2 the real app"
  - "15.3 the status code"
---

# Look behind the answer

You hand in a form at an office. The clerk smiles and says: “Done!” Do you know now that it has been filed in the right folder? You know that the clerk has smiled. If it is important, you ask to see the folder.

## Three questions for each request

{{code taskflow-ch18/TaskFlow.Tests/Integration/TaskJourneyTests.cs 16-31}}

::: rule Three questions
1. **What does the answer say?** The exact status, the address, the message.
2. **What is stored?** The row in the database, or **nothing**, if it was refused.
3. **Who may do this?** What happens without signing in, and as somebody else?
:::

Line 26 asks the database, and not the app. Otherwise, the app would report on itself. And with the two lines above the method, the same test runs for both doors.

{{sim folder}}

## “Nothing” is an answer, too

If the title is too short, the answer should be 400. Good. But has the task perhaps been saved anyway? So the second question also belongs to each refusal:

```csharp
Assert.Empty(await TasksOfAsync(email));
```

## And the third question

Most gaps in the security of web programs are not clever tricks. Somebody changes the number in the address: `/tasks/17` becomes `/tasks/18`. And there is the task of somebody else. The check has been forgotten in *one* of forty addresses.

{{code taskflow-ch18/TaskFlow.Tests/Integration/TaskJourneyTests.cs 46-57}}

A small test does not see this. The repository asks for the user, and the page asks the repository, and only together does it result in “Ben sees nothing”.

::: example What does the status tell you?
Ask for the **exact** one. `EnsureSuccessStatusCode()` is content with 200, 201 and 204. But 201 promises an address to the new thing. And a redirect to the sign-in page ends with 200, too, if the client follows it: the page “Please sign in” arrives perfectly. So our clients do not follow redirects.
:::

::: why
Is it not enough to ask the API afterward, `GET /api/tasks/17`? This is better than nothing. But both could have the same mistake, and it would stay hidden. We had just such a case: the API had stored an empty text and also returned an empty text. From its own point of view, everything was all right.
:::

::: mistakes
- **Checking only the status.** 201, and the date is missing in the database.
- **Comparing the whole page with a text.** Each changed word is red. Look for what matters.
- **Testing only as the owner.** The interesting visitor is the one who should not get in.
:::

## Quick check

{{ask ch18-3}}

## Explain it yourself

{{tell ch18-3}}
