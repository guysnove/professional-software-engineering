namespace TaskFlow.Measuring;

// How many queries has this request sent to the database so far?
public interface IQueryCounter
{
    int Count { get; }
}
