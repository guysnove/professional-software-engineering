using Microsoft.AspNetCore.Mvc;
using TaskFlow.Notifications;
using TaskFlow.Services;

namespace TaskFlow.ViewComponents;

// The number in the menu. It runs on each page, so it asks the database for one number only.
public class UnreadNotificationsViewComponent(INotificationRepository notifications, ICurrentUser user) : ViewComponent
{
    public async Task<IViewComponentResult> InvokeAsync() =>
        user.IsSignedIn ? View(await notifications.CountUnreadAsync(user.Id)) : Content("");
}
