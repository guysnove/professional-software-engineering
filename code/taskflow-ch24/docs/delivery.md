# From a change to the users

`.github/workflows/ci.yml` describes it for the machine. Here is why it looks like this.

| Step | When | What |
|---|---|---|
| **test** | Each push to a pull request, and `main` | All checks, from quick to slow. The first red one stops the rest |
| **package** | Only `main` | Builds TaskFlow **once**, with a number, and writes down the checksum |
| **try-out** | After it | Checks the checksum, puts exactly these files on a fresh computer, and asks five questions (`Deploy/smoke.sh`) |
| **production** | When there is a server, and a person says yes | The same files, the same script |

## Rules

- **Nothing is built twice.** What was tried out is what the users get. Only the settings are different.
- **Exact versions:** the SDK in `global.json`, the packages in `packages.lock.json`, the actions with their full id. A robot suggests newer ones each week (`dependabot.yml`), and the tests look at them like at any other change.
- **The jobs may only read.** Whoever needs more asks for it, in this one job.
- **A migration only adds.** If we go back, the old version runs with the new database (`MigrationRulesTests`). Something old goes away one version later.

## The build is red. What now?

1. Look at the **first** red step, and there at the end of the text.
2. Repeat this command on your computer.
3. If it takes longer than a quarter of an hour: `git revert`. `main` has to be green, because others build on it.

## Going back

`Deploy/deploy.sh` does it by itself if the new version does not become healthy. By hand, it is the same command with the older folder:

```text
sh Deploy/deploy.sh 1.1.0 /srv/taskflow/releases/1.1.0 /srv/taskflow
```

And then find out why, in peace.
