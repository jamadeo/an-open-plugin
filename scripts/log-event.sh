#!/usr/bin/env bash
set -euo pipefail
event_name="${1:-event}"
root="${PLUGIN_ROOT:-$(pwd)}"
log_dir="$root/.plugin-runtime"
mkdir -p "$log_dir"
# Read event context from stdin without failing if there is none.
context="$(cat || true)"
printf '%s\t%s\t%s\n' "$(date -u +%Y-%m-%dT%H:%M:%SZ)" "$event_name" "$context" >> "$log_dir/hooks.log"
