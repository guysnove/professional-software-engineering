using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Options;
using Microsoft.Extensions.Caching.Memory;
using TaskFlow.Caching;
using TaskFlow.Data;
using TaskFlow.Measuring;
using TaskFlow.Models;
using TaskFlow.Notifications;
using TaskFlow.Outbox;
using TaskFlow.Services;
using TaskFlow.Settings;

namespace TaskFlow;

// Which adapter goes into which port. Another database or another mail service: change it here.
public static class InfrastructureServices
{
    public static IServiceCollection AddTaskFlowInfrastructure(this IServiceCollection services, IConfiguration configuration)
    {
        services.AddScoped<QueryCounter>();                                   // one for each request (book 2, chapter 29)
        services.AddScoped<IQueryCounter>(sp => sp.GetRequiredService<QueryCounter>());
        services.AddDbContext<TaskFlowDbContext>((sp, options) => options
            .UseSqlite(configuration.GetConnectionString("TaskFlow")).AddInterceptors(sp.GetRequiredService<QueryCounter>()));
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
        services.AddSingleton<IEmailSender, SmtpEmailSender>();
        services.AddScoped<IOutgoingEmails, EfOutbox>();                      // in the same database as the tasks (book 2, chapter 28)
        services.AddScoped<OutboxSender>();
        services.AddScoped<IGivenUpEmails, GivenUpEmails>();
        services.AddScoped<IUnitOfWork, EfUnitOfWork>();
        services.AddHostedService<EmailWorker>();
        services.AddHostedService<DueReminderService>();
        services.AddHostedService<CleaningUp>();
        return services;
    }
}
