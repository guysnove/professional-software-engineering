using Microsoft.AspNetCore.Mvc;
using TaskFlow.Services;

namespace TaskFlow.Controllers;

// Book 2, chapter 4: the "Blocked by" forms on a task's page.
//   POST /tasks/3/dependencies             task 3 waits for the chosen task
//   POST /tasks/3/dependencies/7/delete    task 3 no longer waits for task 7
[Route("tasks/{taskId:int:min(1)}/dependencies")]
public class DependenciesController(IDependencyRepository dependencies) : Controller
{
    [HttpPost("")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Add([FromRoute] int taskId, int blockerId)
    {
        var (result, message) = await dependencies.AddAsync(taskId, blockerId);
        if (result == AddDependencyResult.NotFound) return NotFound();
        if (result == AddDependencyResult.Refused) TempData["DependencyError"] = message;
        return Back(taskId);
    }

    [HttpPost("{blockerId:int:min(1)}/delete")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Delete([FromRoute] int taskId, [FromRoute] int blockerId) =>
        await dependencies.RemoveAsync(taskId, blockerId) ? Back(taskId) : NotFound();

    private RedirectToRouteResult Back(int taskId) => RedirectToRoute("TaskDetails", new { id = taskId }, "blocked-by");
}
