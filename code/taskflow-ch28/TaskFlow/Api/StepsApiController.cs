using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using TaskFlow.Models;
using TaskFlow.Services;

namespace TaskFlow.Api;

// Chapter 30: a task's checklist, as JSON. The same rules as TasksApiController (Chapter 26).
[ApiController]
[Route("api/tasks/{taskId:int}/steps")]
[AutoValidateAntiforgeryToken]
[EnableRateLimiting("api")]
public class StepsApiController : ControllerBase
{
    private readonly IStepRepository _steps;

    public StepsApiController(IStepRepository steps)
    {
        _steps = steps;
    }

    /// <summary>Lists the steps of a task, in order.</summary>
    /// <param name="taskId">The number of the task.</param>
    [HttpGet]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<IEnumerable<StepDto>>> GetAll(int taskId)
    {
        var steps = await _steps.GetForTaskAsync(taskId);
        if (steps is null)
        {
            return NotFound();
        }
        return Ok(steps.Select(StepDto.From));
    }

    /// <summary>Gives back one step.</summary>
    /// <param name="taskId">The number of the task.</param>
    /// <param name="stepId">The number of the step.</param>
    [HttpGet("{stepId:int}")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<StepDto>> GetById(int taskId, int stepId)
    {
        var step = await _steps.FindAsync(taskId, stepId);
        return step is null ? NotFound() : StepDto.From(step);
    }

    /// <summary>Adds a step at the end.</summary>
    /// <param name="taskId">The number of the task.</param>
    /// <param name="input">The text of the step.</param>
    [HttpPost]
    [ProducesResponseType(StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<StepDto>> Add(int taskId, StepInput input)
    {
        var step = await _steps.AddAsync(taskId, input.Text!);
        if (step is null)
        {
            return NotFound();
        }
        return CreatedAtAction(nameof(GetById), new { taskId, stepId = step.Id }, StepDto.From(step));
    }

    /// <summary>Ticks a step, or unticks it.</summary>
    /// <param name="taskId">The number of the task.</param>
    /// <param name="stepId">The number of the step.</param>
    [HttpPost("{stepId:int}/toggle")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<StepDto>> Toggle(int taskId, int stepId)
    {
        var step = await _steps.ToggleAsync(taskId, stepId);
        return step is null ? NotFound() : StepDto.From(step);
    }

    /// <summary>Deletes a step.</summary>
    /// <param name="taskId">The number of the task.</param>
    /// <param name="stepId">The number of the step.</param>
    [HttpDelete("{stepId:int}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> Delete(int taskId, int stepId)
    {
        return await _steps.DeleteAsync(taskId, stepId) ? NoContent() : NotFound();
    }
}
