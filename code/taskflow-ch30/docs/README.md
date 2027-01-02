# The map

`dotnet run tools/links.cs` checks each link in these documents, and the automatic build does it, too.

## I am new, take me by the hand

- [Getting started](getting-started.md): from an empty computer to your first change

## I want to do something

- [Work together](../CONTRIBUTING.md): branches, messages, reviews
- [Test](testing.md): which test for what, and how to run them
- [Deliver, and go back](delivery.md)
- [Run TaskFlow in containers](containers.md)
- [Look after TaskFlow, and what to do if an alarm comes](operations.md)
- [Plan](planning/README.md): what may begin, and what is done
- [Check whether a version may be released](review.md): `sh tools/review.sh`
- [Write a report after an incident](incidents/template.md)

## I want to look something up

- [The settings](settings.md)
- [The API](api/guidelines.md). The full list is at `/openapi/v1.json` while TaskFlow is running in Development
- [The requirements](requirements/current.md), and [those for teams](requirements/teams-and-notifications.md)
- [The projects and modules](design/modules.md)
- [How fast is TaskFlow?](performance.md)
- [Technical debt](tech-debt.md)

## I want to understand why

- [The structure in three pictures](architecture.md)
- The decisions: [1, four projects](decisions/0001-four-projects.md), [2, check the services](decisions/0002-check-the-services.md), [3, one copy](decisions/0003-one-copy.md), [4, the outbox](decisions/0004-outbox.md), [5, what TaskFlow says about itself](decisions/0005-signals.md)
- [What if more people come?](scalability.md)
- [Who could attack us, and how](security/threat-model.md)
- [A proposal: how does a task belong to a team?](proposals/task-in-a-team.md)
- What has gone wrong: [the exercise of January 2, 2027](incidents/2027-01-02-wrong-setting.md), and [the one with the e-mails](incidents/2027-01-02-stuck-emails.md)
