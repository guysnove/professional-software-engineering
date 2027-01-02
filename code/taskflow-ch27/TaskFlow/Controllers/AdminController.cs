using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TaskFlow.Services;

namespace TaskFlow.Controllers;

// Chapter 25: a page only administrators may open.
[Authorize(Roles = "Admin")]
[Route("admin")]
public class AdminController(AccountService accounts) : Controller
{
    // GET /admin/users  every account, with its number of tasks
    [HttpGet("users")]
    public async Task<IActionResult> Users() => View(await accounts.SummariesAsync());
}
