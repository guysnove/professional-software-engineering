#!/bin/sh
# A copy of the data, while TaskFlow is running:   sh Deploy/backup.sh /srv/taskflow /mnt/other/taskflow
root=$1; target=$2
[ -n "$root" ] && [ -n "$target" ] || { echo "Say: backup.sh TASKFLOW TARGET"; exit 2; }
cd "$root/current" || exit 1
ConnectionStrings__TaskFlow="Data Source=$root/data/taskflow.db" DataProtection__KeysPath="$root/data/keys" \
  dotnet TaskFlow.dll --backup "$target" || exit 1
[ -z "$ALIVE" ] || curl -s -m 10 "$ALIVE" > /dev/null          # only after success: “it has worked” (chapter 29)
