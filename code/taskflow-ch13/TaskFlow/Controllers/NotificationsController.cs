using Microsoft.AspNetCore.Mvc;
using TaskFlow.Notifications;
using TaskFlow.Services;

namespace TaskFlow.Controllers;

// Book 2, chapter 10: the user's own notifications.
[Route("notifications")]
public class NotificationsController(INotificationRepository notifications, ICurrentUser user, AccountService accounts) : Controller
{
    [HttpGet("")]
    public async Task<IActionResult> Index()
    {
        ViewData["ByEmail"] = await accounts.WantsEmailAsync(user.Id);
        return View(await notifications.LatestAsync(user.Id, 50));
    }

    [HttpPost("read")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> MarkAllRead()
    {
        await notifications.MarkAllReadAsync(user.Id);
        return RedirectToAction(nameof(Index));
    }

    [HttpPost("email")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Email(bool byEmail)
    {
        await accounts.SetWantsEmailAsync(user.Id, byEmail);
        return RedirectToAction(nameof(Index));
    }
}
