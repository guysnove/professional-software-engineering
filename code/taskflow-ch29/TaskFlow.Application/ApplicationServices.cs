using Microsoft.Extensions.DependencyInjection;
using TaskFlow.Measuring;
using TaskFlow.Notifications;
using TaskFlow.Services;
using TaskFlow.UseCases;

namespace TaskFlow;

// What the application layer brings along. No database, no mail server, no web.
public static class ApplicationServices
{
    public static IServiceCollection AddTaskFlowApplication(this IServiceCollection services)
    {
        // Book 2, chapter 8: the rules for a new task, in this order. A new rule is a new class and one line here.
        services.AddScoped<INewTaskRule, DueNotInPastRule>();
        services.AddScoped<INewTaskRule, DueWithinFiveYearsRule>();
        services.AddScoped<INewTaskRule>(sp => sp.GetRequiredService<ProjectExistsRule>());      // the same object as below
        services.AddScoped<INewTaskRule, DuplicateTitleRule>();
        services.AddScoped<NewTaskChecker>();
        services.AddScoped<ProjectExistsRule>();              // chapter 9: the form for editing asks this one alone

        // Book 2, chapter 10: notifications
        services.AddScoped<INotificationChannel, InAppChannel>();             // the ways to deliver a message
        services.AddScoped<INotificationChannel, EmailChannel>();
        services.AddScoped<Notifier>();
        services.AddScoped<ITaskCompletedObserver, ReadyTasksObserver>();     // who hears about completed tasks
        services.AddScoped<TaskEvents>();
        services.AddScoped<DueReminders>();

        services.AddMetrics();                                // book 2, chapter 29
        services.AddSingleton<TaskFlowNumbers>();

        services.AddScoped<AccountService>();
        services.AddScoped<CompleteTask>();
        return services;
    }
}
