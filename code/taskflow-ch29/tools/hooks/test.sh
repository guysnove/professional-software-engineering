#!/bin/sh
# The hook is a program, so it has tests:  sh tools/hooks/test.sh
cd "$(dirname "$0")" || exit 1
file=$(mktemp); bad=0
check() { printf '%s\n' "$2" > "$file"; if sh ./commit-msg "$file" 2>/dev/null; then got=yes; else got=no; fi
          [ "$got" = "$1" ] || { bad=1; echo "RED  expected $1: $2"; }; }
check yes "Show only the overdue tasks"
check yes "fixup! Show only the overdue tasks"
check yes "Merge branch 'main' into feature/show-overdue"
check yes "$(printf 'A%.0s' $(seq 72))"
check no  "$(printf 'A%.0s' $(seq 73))"
check no  "show only the overdue tasks"
check no  "Show only the overdue tasks."
check no  "Fix"
check no  "WIP"
check no  ""
rm -f "$file"; [ $bad = 0 ] && echo "The hook is right in all 10 cases."; exit $bad
