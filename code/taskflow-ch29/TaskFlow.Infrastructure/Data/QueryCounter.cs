using System.Data.Common;
using Microsoft.EntityFrameworkCore.Diagnostics;
using TaskFlow.Measuring;

namespace TaskFlow.Data;

// Book 2, chapter 29: stands next to the database connection of one request, and counts.
public class QueryCounter : DbCommandInterceptor, IQueryCounter
{
    private int _count;
    public int Count => _count;

    public override DbCommand CommandInitialized(CommandEndEventData eventData, DbCommand result)
    {
        Interlocked.Increment(ref _count);
        return result;
    }
}
