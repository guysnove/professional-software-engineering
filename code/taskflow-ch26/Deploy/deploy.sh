#!/bin/sh
# Puts a new version in place of the old one. If it is not healthy, the old one comes back by itself.
#   sh Deploy/deploy.sh 1.2.0 /tmp/published /srv/taskflow
#
#   /srv/taskflow/releases/1.1.0      each version has a folder of its own, and stays
#   /srv/taskflow/releases/1.2.0
#   /srv/taskflow/current             a sign that points to the one that is running
#   /srv/taskflow/data                the database and the keys. They belong to no version
#   /srv/taskflow/settings.env        the settings for the next version, such as TaskFlow__SiteName="TaskFlow"
# Each version keeps a copy of its settings. So going back takes back a wrong setting, too.
version=$1; package=$2; root=$3; url=${URL:-http://127.0.0.1:5000}; wait=${WAIT:-20}
[ -d "$package" ] && [ -n "$root" ] || { echo "Say: deploy.sh VERSION FOLDER TARGET"; exit 2; }
mkdir -p "$root/releases" "$root/data/keys"

stop() {
  [ -f "$root/pid" ] || return 0
  kill "$(cat "$root/pid")" 2>/dev/null
  for _ in 1 2 3 4 5 6 7 8 9 10; do kill -0 "$(cat "$root/pid")" 2>/dev/null || break; sleep 0.5; done
  rm -f "$root/pid"
}
start() {
  ln -sfn "releases/$1" "$root/current"
  ( cd "$root/current" || exit 1
    export ASPNETCORE_ENVIRONMENT=Production ASPNETCORE_URLS="$url"
    export ConnectionStrings__TaskFlow="Data Source=$root/data/taskflow.db" DataProtection__KeysPath="$root/data/keys"
    set -a; [ -f settings.env ] && . ./settings.env; set +a
    exec dotnet TaskFlow.dll ) > "$root/$1.log" 2>&1 &
  echo $! > "$root/pid"
}
healthy() {
  i=0
  while [ "$i" -lt "$wait" ]; do
    [ "$(curl -s -m 2 "$url/health")" = Healthy ] && return 0
    kill -0 "$(cat "$root/pid")" 2>/dev/null || return 1          # it has ended: no need to go on waiting
    sleep 1; i=$((i + 1))
  done
  return 1
}

before=$(readlink "$root/current" 2>/dev/null | sed 's#releases/##')
echo "Running now: ${before:-nothing}"
if [ "$(realpath "$package")" != "$(realpath -m "$root/releases/$version")" ]; then      # the same folder: going back by hand
  rm -rf "$root/releases/${version:?}"; cp -r "$package" "$root/releases/$version"
  [ -f "$root/settings.env" ] && cp "$root/settings.env" "$root/releases/$version/settings.env"
fi

stop; start "$version"
if healthy; then echo "$version is healthy"; exit 0; fi

echo "$version is NOT healthy: $(grep -o "The folder for the database[^\"\\]*\|Unhandled exception\.[^\"\\]*" "$root/$version.log" | head -1)"
stop
[ -n "$before" ] && [ "$before" != "$version" ] || { echo "There is no older version to go back to"; exit 1; }
start "$before"
if healthy; then echo "$before is back, and healthy"; else echo "$before does not work either. Call somebody!"; fi
exit 1                                                            # going back is good, but it is no success
