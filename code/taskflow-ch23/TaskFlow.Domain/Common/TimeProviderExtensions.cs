namespace TaskFlow.Common;

// Book 2, chapter 11: moved here from Services. It knows nothing about tasks.
public static class TimeProviderExtensions
{
    // Today's date, according to the TimeProvider (a fake one in tests: Chapter 28).
    public static DateOnly Today(this TimeProvider time) =>
        DateOnly.FromDateTime(time.GetLocalNow().DateTime);
}
