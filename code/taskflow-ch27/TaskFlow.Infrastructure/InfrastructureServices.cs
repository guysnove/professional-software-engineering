using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Options;
using Microsoft.Extensions.Caching.Memory;
using TaskFlow.Caching;
using TaskFlow.Data;
using TaskFlow.Models;
using TaskFlow.Notifications;
using TaskFlow.Services;
using TaskFlow.Settings;

namespace TaskFlow;

// Which adapter goes into which port. Another database or another mail service: change it here.
public static class InfrastructureServices
{
    public static IServiceCollection AddTaskFlowInfrastructure(this IServiceCollection services, IConfiguration configuration)
    {
        services.AddDbContext<TaskFlowDbContext>(options => options.UseSqlite(configuration.GetConnectionString("TaskFlow")));
        services.AddMemoryCache();
        services.AddScoped<EfTaskRepository>();                               // the real one, and a wrapper around it that remembers:
        services.AddScoped<ITaskRepository>(sp => new RememberedDueCounts(
            sp.GetRequiredService<EfTaskRepository>(), sp.GetRequiredService<IMemoryCache>(),
            sp.GetRequiredService<ICurrentUser>(), sp.GetRequiredService<IOptions<TaskFlowOptions>>()));
        services.AddScoped<IProjectRepository, EfProjectRepository>();
        services.AddScoped<IStepRepository, EfStepRepository>();
        services.AddScoped<IDependencyRepository, EfDependencyRepository>();
        services.AddScoped<INotificationRepository, EfNotificationRepository>();
        services.AddScoped<INotificationQueries, EfNotificationQueries>();
        services.AddScoped<IAccountStore, EfAccountStore>();
        services.AddScoped<IAnswerStore, EfAnswerStore>();
        services.AddScoped<IPasswordHasher<User>, PasswordHasher<User>>();

        services.AddOptions<EmailOptions>().Bind(configuration.GetSection(EmailOptions.Section)).ValidateDataAnnotations().ValidateOnStart();
        services.AddSingleton<SmtpEmailSender>();                             // really sends, and is wrapped:
        services.AddSingleton<IEmailSender>(sp => new RetryingEmailSender(
            sp.GetRequiredService<SmtpEmailSender>(), sp.GetRequiredService<IOptions<EmailOptions>>(),
            sp.GetRequiredService<ILogger<RetryingEmailSender>>()));
        services.AddSingleton<OutgoingEmails>();                              // one queue for all requests and the worker
        services.AddSingleton<IOutgoingEmails>(sp => sp.GetRequiredService<OutgoingEmails>());
        services.AddHostedService<EmailWorker>();
        services.AddHostedService<DueReminderService>();
        return services;
    }
}
