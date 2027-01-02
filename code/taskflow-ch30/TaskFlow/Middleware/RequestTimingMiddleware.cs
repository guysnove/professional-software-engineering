using System.Diagnostics;
using TaskFlow.Measuring;

namespace TaskFlow.Middleware;

// Logs every request: method, path, status code and the time it took.
// (Chapter 18 wrote this inline in Program.cs; here it's a class of its own.)
public class RequestTimingMiddleware
{
    private readonly RequestDelegate _next;                        // the rest of the pipeline
    private readonly ILogger<RequestTimingMiddleware> _logger;

    public RequestTimingMiddleware(RequestDelegate next, ILogger<RequestTimingMiddleware> logger)
    {
        _next = next;
        _logger = logger;
    }

    public async Task InvokeAsync(HttpContext context, IQueryCounter queries, TaskFlowNumbers numbers)
    {
        var timer = Stopwatch.StartNew();
        await _next(context);                                       // everything after this middleware
        _logger.LogInformation("{Method} {Path} -> {Status} in {Ms} ms, {Queries} queries",            // without the query: it may contain what somebody searches for
            context.Request.Method, context.Request.Path,
            context.Response.StatusCode, timer.ElapsedMilliseconds, queries.Count);
        numbers.RequestNeeded(queries.Count);
    }
}
