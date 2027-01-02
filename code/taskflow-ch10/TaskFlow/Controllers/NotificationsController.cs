using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TaskFlow.Data;
using TaskFlow.Notifications;
using TaskFlow.Services;

namespace TaskFlow.Controllers;

// Book 2, chapter 10: the user's own notifications.
[Route("notifications")]
public class NotificationsController(INotificationRepository notifications, ICurrentUser user, TaskFlowDbContext db) : Controller
{
    [HttpGet("")]
    public async Task<IActionResult> Index()
    {
        ViewData["ByEmail"] = (await db.Users.FindAsync(user.Id))!.EmailNotifications;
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
        int id = user.Id;
        await db.Users.Where(u => u.Id == id).ExecuteUpdateAsync(set => set.SetProperty(u => u.EmailNotifications, byEmail));
        return RedirectToAction(nameof(Index));
    }
}
