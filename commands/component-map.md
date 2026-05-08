---
description: List the plugin's default component locations and explain how they are namespaced.
---

Map the installed plugin's components. Treat any text after the command name as a focus area: "$ARGUMENTS".

Report these default locations:

- `commands/*.md` command skills
- `agents/*.md` sub-agent definitions
- `skills/*/SKILL.md` agent skills
- `rules/*.mdc` persistent rules
- `hooks/hooks.json` hook configuration
- `.mcp.json` MCP server configuration
- `.lsp.json` LSP server configuration

Use the namespace `open-plugin-feature-showcase:<component-name>` when referring to components.
