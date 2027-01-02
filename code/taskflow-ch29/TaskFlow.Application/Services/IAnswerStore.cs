using TaskFlow.Models;

namespace TaskFlow.Services;

// A port for answers that may be needed again (book 2, chapter 15).
public interface IAnswerStore
{
    // From here to KeepAsync, everything is one unit. A second request with the same key has to wait.
    Task<IAsyncDisposable> BeginAsync();
    Task<SavedAnswer?> FindAsync(string key);
    Task KeepAsync(SavedAnswer answer);                  // saves the answer together with the work
}
