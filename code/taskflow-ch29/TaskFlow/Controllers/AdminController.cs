using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TaskFlow.Notifications;
using TaskFlow.Services;

namespace TaskFlow.Controllers;

// Chapter 25: a page only administrators may open.
[Authorize(Roles = "Admin")]
[Route("admin")]
public class AdminController(AccountService accounts, IGivenUpEmails emails) : Controller
{
    // GET /admin/users  every account, with its number of tasks
    [HttpGet("users")]
    public async Task<IActionResult> Users() => View(await accounts.SummariesAsync());

    // GET /admin/emails  the ones that were given up (book 2, chapter 29)
    [HttpGet("emails")]
    public async Task<IActionResult> Emails() => View(await emails.ListAsync());

    [HttpPost("emails/again"), ValidateAntiForgeryToken]
    public async Task<IActionResult> TryAgain()
    {
        TempData["Message"] = $"{await emails.TryAllAgainAsync()} will be tried again in a moment.";
        return RedirectToAction(nameof(Emails));
    }
}
