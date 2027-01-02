using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;
using TaskFlow.Models;
using TaskFlow.Services;

namespace TaskFlow.Api;

// Book 2, chapter 15: with the header Idempotency-Key, a program may send the same request again.
// It gets the same answer, and nothing is created twice.
[AttributeUsage(AttributeTargets.Method)]
public sealed class SafeToRepeatAttribute : Attribute, IAsyncActionFilter
{
    public async Task OnActionExecutionAsync(ActionExecutingContext context, ActionExecutionDelegate next)
    {
        string? key = context.HttpContext.Request.Headers["Idempotency-Key"];
        if (string.IsNullOrWhiteSpace(key))
        {
            await next();                                // without a key: as before
            return;
        }

        var answers = context.HttpContext.RequestServices.GetRequiredService<IAnswerStore>();
        string fingerprint = FingerprintOf(context);
        await using var unit = await answers.BeginAsync();

        if (await answers.FindAsync(key) is { } saved)
        {
            context.Result = saved.Fingerprint == fingerprint ? SayItAgain(context, saved) : DifferentRequest();
            return;                                      // the action does not run again
        }

        var done = await next();
        if (done.Result is CreatedAtActionResult { Value: { } value } created)     // mistakes are not kept: correct them, and send again
        {
            var url = context.HttpContext.RequestServices.GetRequiredService<LinkGenerator>();
            await answers.KeepAsync(new SavedAnswer
            {
                Key = key,
                Fingerprint = fingerprint,
                Location = url.GetUriByAction(context.HttpContext, created.ActionName, values: created.RouteValues)!,
                Body = JsonSerializer.Serialize(value, JsonSerializerOptions.Web),
            });
        }
    }

    private static ContentResult SayItAgain(ActionExecutingContext context, SavedAnswer saved)
    {
        context.HttpContext.Response.Headers.Location = saved.Location;
        return new() { StatusCode = StatusCodes.Status201Created, Content = saved.Body, ContentType = "application/json; charset=utf-8" };
    }

    private static ObjectResult DifferentRequest() => new(new ProblemDetails
    {
        Status = StatusCodes.Status422UnprocessableEntity,
        Title = "This key was used for another request.",
        Detail = "Use a new Idempotency-Key for each new task.",
    })
    { StatusCode = StatusCodes.Status422UnprocessableEntity, ContentTypes = { "application/problem+json" } };

    private static string FingerprintOf(ActionExecutingContext context) => Convert.ToHexString(SHA256.HashData(
        Encoding.UTF8.GetBytes(context.HttpContext.Request.Path + JsonSerializer.Serialize(context.ActionArguments))));
}
