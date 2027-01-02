# TaskFlow in containers

```text
docker compose up --build        builds and starts everything. Then open http://localhost:8080
docker compose logs -f app       what does TaskFlow say?
docker compose down              stops it. The data stays
docker compose down --volumes    stops it, and DELETES the data
```

| Part | What it is | Who can reach it |
|---|---|---|
| `proxy` | nginx, as it is | You, at port 8080, and only from this computer |
| `app` | TaskFlow, from `Deploy/Dockerfile` | Only `proxy` |
| `data` | A volume: the database, the keys, the e-mails as files | Only `app` |

## The image

- **Two stages.** The compiler stays in the first one. About 400 MB instead of 2 GB, and our source code is not in it.
- **It runs as the user `app`**, who may write only into `/data`.
- **No settings for a certain place are in it, and no secrets.** They come from outside when it starts ([settings](settings.md)). Each step of a Dockerfile stays readable in the image, even if a later one deletes something.
- **`Proxy__TrustedNetwork`** must fit the network in `compose.yaml`. Otherwise all visitors look like one.

`DockerfileTests` checks that no project is missing. The job `container` in the build starts everything and asks the five questions of `Deploy/smoke.sh`.

## On a real server

The same image, with HTTPS at the proxy, real e-mails, and a backup of the volume that somebody has restored at least once.
