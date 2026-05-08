#!/usr/bin/env python3
"""Validate the example plugin manifest's relative path fields."""
from __future__ import annotations

import json
import os
import re
import sys
from pathlib import Path

ROOT = Path(os.environ.get("PLUGIN_ROOT", Path.cwd())).resolve()
MANIFEST = ROOT / ".plugin" / "plugin.json"
NAME_RE = re.compile(r"^(?!.*--)(?!.*\.\.)[a-z0-9](?:[a-z0-9.-]{0,62}[a-z0-9])?$")
PATH_FIELDS = {
    "logo",
    "commands",
    "agents",
    "skills",
    "rules",
    "hooks",
    "mcpServers",
    "lspServers",
    "outputStyles",
}


def iter_paths(value):
    if isinstance(value, str):
        yield value
    elif isinstance(value, list):
        for item in value:
            yield from iter_paths(item)
    elif isinstance(value, dict):
        for item in value.get("paths", []):
            yield from iter_paths(item)


def main() -> int:
    if not MANIFEST.exists():
        print(f"missing manifest: {MANIFEST}", file=sys.stderr)
        return 1
    data = json.loads(MANIFEST.read_text())
    name = data.get("name", "")
    if not NAME_RE.match(name):
        print(f"invalid plugin name: {name!r}", file=sys.stderr)
        return 1
    errors: list[str] = []
    for field in PATH_FIELDS:
        if field not in data:
            continue
        for path in iter_paths(data[field]):
            if path.startswith(("http://", "https://")) and field == "logo":
                continue
            if not path.startswith("./"):
                errors.append(f"{field}: {path!r} must start with ./")
            if "../" in path or path == "..":
                errors.append(f"{field}: {path!r} must not traverse outside plugin")
    if errors:
        for error in errors:
            print(error, file=sys.stderr)
        return 1
    print("open-plugin-feature-showcase manifest path checks passed")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
