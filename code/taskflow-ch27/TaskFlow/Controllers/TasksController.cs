using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using TaskFlow.Common;
using TaskFlow.Models;
using TaskFlow.Services;
using TaskFlow.UseCases;

namespace TaskFlow.Controllers;

// Attribute routing: every address of this controller starts with /tasks.
[Route("tasks")]
public class TasksController : Controller
{
    private readonly ITaskRepository _repository;
    private readonly IProjectRepository _projects;
    private readonly ProjectExistsRule _projectExists;
    private readonly NewTaskChecker _newTasks;
    private readonly CompleteTask _completeTask;
    private readonly ILogger<TasksController> _logger;

    // Dependency injection passes in all six: see Program.cs.
    public TasksController(ITaskRepository repository, IProjectRepository projects,
                           ProjectExistsRule projectExists, NewTaskChecker newTasks,
                           CompleteTask completeTask, ILogger<TasksController> logger)
    {
        _repository = repository;
        _projects = projects;
        _projectExists = projectExists;
        _newTasks = newTasks;
        _completeTask = completeTask;
        _logger = logger;
    }

    // GET /tasks            all tasks
    // GET /tasks?show=open  only unfinished tasks
    // GET /tasks?sort=priority
    // GET /tasks?project=2  only one project's tasks (Chapter 24)
    // GET /tasks?q=login    only tasks with this word in the title (book 2, chapter 3)
    // GET /tasks?page=2     50 tasks at a time (book 2, chapter 26)
    [HttpGet("")]
    public async Task<IActionResult> Index(string? show, string? sort, int? project, string? q, int? page, [FromServices] TimeProvider time)
    {
        var query = TaskListQuery.From(show, sort, project, q);
        var tasks = ListPage.Cut(query.Apply(await _repository.GetAllAsync(), time.Today()), page ?? 1);
        ViewData["Steps"] = await _repository.CountStepsAsync([.. tasks.Items.Select(t => t.Id)]);
        ViewData["Show"] = query.Show;
        ViewData["Sort"] = query.Sort;
        ViewData["Project"] = query.Project;
        ViewData["Search"] = query.Search;
        return View(tasks);
    }

    // GET /tasks/3
    [HttpGet("{id:int:min(1)}", Name = "TaskDetails")]
    public async Task<IActionResult> Details(int id)
    {
        var task = await _repository.FindAsync(id);
        if (task is null)
        {
            _logger.LogWarning("Task {TaskId} was requested but doesn't exist", id);
            return NotFound();
        }
        return View(task);
    }

    // GET /tasks/new  shows the empty form
    // GET /tasks/new?project=2  the project is chosen already
    // GET /tasks/quick  a page that works through the JSON API, with JavaScript (Chapter 26)
    [HttpGet("quick")]
    public IActionResult Quick() => View();

    [HttpGet("new")]
    public async Task<IActionResult> Create(int? project)
    {
        await LoadProjectChoicesAsync();
        return View(new TaskInput { ProjectId = project });
    }

    // POST /tasks/new  model binding fills a TaskInput from the form
    [HttpPost("new")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Create(TaskInput input)
    {
        // Book 2, chapter 8: the rules are in classes of their own. Warnings come only when all else is fine.
        foreach (var problem in await _newTasks.ProblemsAsync(input, withWarnings: ModelState.IsValid))
        {
            ModelState.AddModelError(problem.Field, problem.Message);
            if (problem.IsWarning) ViewData["PossibleDuplicate"] = true;
        }
        if (!ModelState.IsValid)
        {
            await LoadProjectChoicesAsync();
            return View(input);   // the same form, with the values and the messages
        }
        var task = await _repository.AddAsync(input);
        _logger.LogInformation("Task {TaskId} created", task.Id);
        TempData["Message"] = $"Added \"{task.Title}\".";
        return RedirectToAction(nameof(Index));
    }

    // GET /tasks/3/edit
    [HttpGet("{id:int:min(1)}/edit")]
    public async Task<IActionResult> Edit(int id)
    {
        var task = await _repository.FindAsync(id);
        if (task is null)
        {
            return NotFound();
        }
        return await EditFormAsync(id, TaskInput.From(task));
    }

    // POST /tasks/3/edit  [FromRoute]: the id comes from the address, never from the form
    [HttpPost("{id:int:min(1)}/edit")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Edit([FromRoute] int id, TaskInput input)
    {
        if (await _projectExists.CheckAsync(input) is { } problem)
        {
            ModelState.AddModelError(problem.Field, problem.Message);
        }
        if (!ModelState.IsValid) return await EditFormAsync(id, input);

        return await _repository.UpdateAsync(id, input) switch
        {
            SaveResult.NotFound => NotFound(),
            SaveResult.Conflict => await ShowConflictAsync(id, input),
            _ => SavedBackToTheTask(id, input),
        };
    }

    // Someone saved this task after the form was shown. Keep the visitor's values,
    // show what is saved now, and let them decide.
    private async Task<IActionResult> ShowConflictAsync(int id, TaskInput input)
    {
        var current = await _repository.FindAsync(id);
        if (current is null) return NotFound();

        _logger.LogWarning("Edit conflict on task {TaskId}", id);
        ModelState.AddModelError("", "Someone else saved this task while you were editing it. "
            + "Your changes were not saved. Check the saved values below, then save again "
            + "to replace them with yours.");
        ModelState.Remove(nameof(input.Version));    // so the form shows the new version
        input.Version = current.Version;
        ViewData["Current"] = current;
        return await EditFormAsync(id, input);
    }

    private RedirectToRouteResult SavedBackToTheTask(int id, TaskInput input)
    {
        TempData["Message"] = $"Saved \"{input.Title!.Trim()}\".";
        return RedirectToRoute("TaskDetails", new { id });
    }

    private async Task<ViewResult> EditFormAsync(int id, TaskInput input)
    {
        ViewData["Id"] = id;
        await LoadProjectChoicesAsync();
        return View("Edit", input);
    }

    // POST /tasks/3/done  marks a task as done
    [HttpPost("{id:int:min(1)}/done")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Done([FromRoute] int id)
    {
        return await _completeTask.RunAsync(id) ? RedirectToAction(nameof(Index)) : NotFound();
    }

    // GET /tasks/3/delete  asks "are you sure?" (deleting never happens on a GET)
    [HttpGet("{id:int:min(1)}/delete")]
    public async Task<IActionResult> Delete(int id)
    {
        var task = await _repository.FindAsync(id);
        if (task is null)
        {
            return NotFound();
        }
        return View(task);
    }

    // POST /tasks/3/delete  really deletes
    [HttpPost("{id:int:min(1)}/delete")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> DeleteConfirmed([FromRoute] int id)
    {
        var task = await _repository.FindAsync(id);
        if (task is null || !await _repository.DeleteAsync(id))
        {
            return NotFound();
        }
        _logger.LogInformation("Task {TaskId} deleted", id);
        TempData["Message"] = $"Deleted \"{task.Title}\".";
        return RedirectToAction(nameof(Index));
    }

    // The project drop-down's choices, for the add and edit forms.
    private async Task LoadProjectChoicesAsync()
    {
        var projects = await _projects.GetChoicesAsync();
        ViewData["Projects"] = new SelectList(projects, nameof(Project.Id), nameof(Project.Name));
    }
}
