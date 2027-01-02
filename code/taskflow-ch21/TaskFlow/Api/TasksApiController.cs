using System.Globalization;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.AspNetCore.Mvc;
using TaskFlow.Models;
using TaskFlow.Services;
using TaskFlow.UseCases;

namespace TaskFlow.Api;

// TaskFlow's tasks, as JSON, for programs rather than people (Chapter 26).
// [ApiController]: invalid input is answered with 400 automatically, and [FromBody] is assumed.
[ApiController]
[Route("api/tasks")]
[AutoValidateAntiforgeryToken] // POST, PUT and DELETE need the X-CSRF-TOKEN header
[EnableRateLimiting("api")]    // Chapter 27: 20 requests per 10 seconds per user
public class TasksApiController : ControllerBase
{
    private readonly ITaskRepository _tasks;
    private readonly ProjectExistsRule _projectExists;
    private readonly NewTaskChecker _newTasks;
    private readonly CompleteTask _completeTask;

    public TasksApiController(ITaskRepository tasks, ProjectExistsRule projectExists, NewTaskChecker newTasks, CompleteTask completeTask)
    {
        _newTasks = newTasks;
        _completeTask = completeTask;
        _tasks = tasks;
        _projectExists = projectExists;
    }

    // GET /api/tasks                          all tasks of the signed-in user, as since the first book
    // GET /api/tasks?done=false               only open ones
    // GET /api/tasks?page=2&pageSize=20       one page. X-Total-Count says how many there are, Link leads to the next page
    [HttpGet]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<IEnumerable<TaskDto>>> GetAll([FromQuery] TaskQuery query, CancellationToken cancel)
    {
        bool paged = query.Page is not null || query.PageSize is not null;
        int page = query.Page ?? 1, size = query.PageSize ?? 20;
        var (tasks, total) = await _tasks.PageAsync(query.Done, page, paged ? size : null, cancel);

        Response.Headers["X-Total-Count"] = total.ToString(CultureInfo.InvariantCulture);
        if (paged && page * (long)size < total)
        {
            string next = Url.Action(nameof(GetAll), new { done = query.Done, page = page + 1, pageSize = size })!;
            Response.Headers.Link = $"<{next}>; rel=\"next\"";
        }
        return Ok(tasks.Select(TaskDto.From));
    }

    // GET /api/tasks/3
    [HttpGet("{id:int}")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<TaskDto>> GetById(int id)
    {
        var task = await _tasks.FindAsync(id);
        if (task is null)
        {
            return NotFound();
        }
        return TaskDto.From(task);
    }

    // POST /api/tasks  with a JSON body; answers 201 Created, and where to find the new task
    // With the header Idempotency-Key, it may be sent again if no answer came (book 2, chapter 15).
    [HttpPost]
    [SafeToRepeat]
    [ProducesResponseType(StatusCodes.Status201Created)]   // tells /openapi/v1.json what really happens
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status422UnprocessableEntity)]
    public async Task<ActionResult<TaskDto>> Create(TaskInput input)
    {
        // Book 2, chapter 8: the same rules as the form. A program cannot answer a warning, so it gets only errors.
        foreach (var problem in await _newTasks.ProblemsAsync(input, withWarnings: false))
        {
            ModelState.AddModelError(problem.Field, problem.Message);
        }
        if (!ModelState.IsValid) return ValidationProblem(ModelState);

        var task = await _tasks.AddAsync(input);
        var saved = await _tasks.FindAsync(task.Id);          // with its project's name
        return CreatedAtAction(nameof(GetById), new { id = task.Id }, TaskDto.From(saved!));
    }

    // PUT /api/tasks/3  replaces the editable fields; the body must include the Version it was based on
    [HttpPut("{id:int}")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    [ProducesResponseType(StatusCodes.Status409Conflict)]
    public async Task<ActionResult<TaskDto>> Update(int id, TaskInput input)
    {
        if (await _projectExists.CheckAsync(input) is { } problem)        // the same rule as in the form (D-1 is paid)
        {
            ModelState.AddModelError(problem.Field, problem.Message);
            return ValidationProblem(ModelState);
        }
        var result = await _tasks.UpdateAsync(id, input);
        if (result == SaveResult.NotFound)
        {
            return NotFound();
        }
        if (result == SaveResult.Conflict)
        {
            return Problem(statusCode: StatusCodes.Status409Conflict,
                           title: "The task was changed by someone else.",
                           detail: "Fetch it again, apply your change, and send it with the new Version.");
        }
        var saved = await _tasks.FindAsync(id);
        return TaskDto.From(saved!);
    }

    // POST /api/tasks/3/done
    [HttpPost("{id:int}/done")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> MarkDone(int id)
    {
        return await _completeTask.RunAsync(id) ? NoContent() : NotFound();
    }

    // DELETE /api/tasks/3
    [HttpDelete("{id:int}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> Delete(int id)
    {
        return await _tasks.DeleteAsync(id) ? NoContent() : NotFound();
    }
}
