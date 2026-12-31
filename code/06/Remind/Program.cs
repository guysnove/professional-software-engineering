var today = new DateOnly(2026, 12, 15);                                    // a Tuesday
DateOnly thursday = today.AddDays(2), friday = today.AddDays(3), yesterday = today.AddDays(-1);

Check("due on Thursday: remind", true, ShouldRemind(new(thursday, false, "Sam"), today, null));
Check("reminded already", false, ShouldRemind(new(thursday, false, "Sam"), today, thursday));
Check("the date has moved: remind again", true, ShouldRemind(new(thursday, false, "Sam"), today, yesterday));
Check("finished", false, ShouldRemind(new(thursday, true, "Sam"), today, null));
Check("due on Friday: too early", false, ShouldRemind(new(friday, false, "Sam"), today, null));
Check("due yesterday: too late", false, ShouldRemind(new(yesterday, false, "Sam"), today, null));
Check("nobody works on it", false, ShouldRemind(new(thursday, false, null), today, null));

static bool ShouldRemind(TeamTask task, DateOnly today, DateOnly? remindedFor)
{
    if (task.Done || task.Due is null || task.Person is null) return false;
    if (task.Due < today) return false;                                    // that is overdue, not soon
    if (task.Due == remindedFor) return false;                             // once for each due date
    return task.Due <= today.AddDays(2);                                   // calendar days
}

static void Check(string what, object expected, object actual) =>
    Console.WriteLine($"{(expected.Equals(actual) ? "ok   " : "WRONG")} {what}: expected {expected}, got {actual}");

record TeamTask(DateOnly? Due, bool Done, string? Person);
