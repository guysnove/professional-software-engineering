# Getting started

About 20 minutes. Somebody has gone through this page word for word, in an empty folder, on January 2, 2027, with Linux.

## 1. What you need

| | Check it with | You should see |
|---|---|---|
| The .NET SDK | `dotnet --version` | `10.0.` and something |
| Git | `git --version` | any version |

## 2. Get the code

```text
git clone https://github.com/guysnove/professional-software-engineering.git
cd professional-software-engineering/code/taskflow-ch23
```

All other commands are typed in this folder.

## 3. Build it, and test it

```text
dotnet build TaskFlow.slnx
dotnet test TaskFlow.slnx --filter "Category!=E2E&Category!=Growth"
```

The first one ends with `0 Warning(s)` and `0 Error(s)`. The second one ends with `Passed!`.

The test with a real browser needs one more step, and only once: `pwsh TaskFlow.Tests/bin/Debug/net10.0/playwright.ps1 install chromium`. For this, you need [PowerShell](https://learn.microsoft.com/powershell/), also on Linux and macOS.

## 4. Start it

```text
dotnet run --project TaskFlow
```

The first time, about 400 lines run past, because the database is being created. Wait for `Now listening on: http://localhost:5135`, and open this address. Register with any address, such as `ana@example.com`: nothing leaves your computer. The first user gets some sample tasks.

What has appeared in the folder `TaskFlow`:

- `taskflow.db` is the database. Delete it if you want to begin again.
- `mail-outbox` contains the e-mails that would have been sent, as files. It appears with the first one.

## 5. Your first change

Switch on the check for commit messages: `git config core.hooksPath tools/hooks` (if TaskFlow is a repository of its own). Then read [How we work together](../CONTRIBUTING.md).

## If something does not work

| You see | The reason | What helps |
|---|---|---|
| `address already in use` | TaskFlow, or something else, is running on this port already | Stop it, or `dotnet run --project TaskFlow --urls http://localhost:5200` |
| `A compatible .NET SDK was not found` | An older SDK | Install version 10 |
| `dotnet ef` is not found | This tool is not part of the SDK | `dotnet tool install --global dotnet-ef`, then open a new terminal |
| Something else | We have forgotten something | Tell us, or even better: change this page |
