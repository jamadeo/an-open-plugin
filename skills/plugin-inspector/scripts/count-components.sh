#!/usr/bin/env bash
set -euo pipefail
root="${1:-${PLUGIN_ROOT:-$(pwd)}}"
printf 'commands=%s\n' "$(find "$root/commands" -maxdepth 1 -name '*.md' 2>/dev/null | wc -l | tr -d ' ')"
printf 'agents=%s\n' "$(find "$root/agents" -maxdepth 1 -name '*.md' 2>/dev/null | wc -l | tr -d ' ')"
printf 'skills=%s\n' "$(find "$root/skills" -mindepth 2 -maxdepth 2 -name 'SKILL.md' 2>/dev/null | wc -l | tr -d ' ')"
printf 'rules=%s\n' "$(find "$root/rules" -maxdepth 1 -name '*.mdc' 2>/dev/null | wc -l | tr -d ' ')"
