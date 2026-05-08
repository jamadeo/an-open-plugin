# Open Plugin Feature Showcase

This directory is an example **Open Plugin** that targets the Open Plugins Specification v1.0.0. It demonstrates every component type listed in the specification:

- Manifest metadata in `.plugin/plugin.json`
- Slash-command skills in `commands/` and a manifest-declared custom command directory
- Sub-agents in `agents/` and a custom agents directory
- Agent Skills in `skills/*/SKILL.md` and a custom skills directory
- Persistent rules in `rules/*.mdc` and a custom rules directory
- Hook configuration in `hooks/hooks.json` and an additional manifest-declared hook file
- MCP server configuration in `.mcp.json` and an additional manifest-declared MCP file
- LSP server configuration in `.lsp.json` and an additional manifest-declared LSP file
- Output styles in `styles/` and a custom output style file
- Static assets, license, and changelog files

## Specification features represented

| Feature | Example |
| --- | --- |
| Vendor-neutral manifest location | `.plugin/plugin.json` |
| Required manifest `name` | `open-plugin-feature-showcase` |
| Metadata fields | `version`, `description`, `author`, `homepage`, `repository`, `license`, `logo`, `keywords` |
| Default component discovery | `commands/`, `agents/`, `skills/`, `rules/`, `hooks/hooks.json`, `.mcp.json`, `.lsp.json` |
| Custom component paths | `custom/`, `config/`, and `custom-output-styles/` entries in the manifest |
| Object path field form | `skills`, `hooks`, `mcpServers`, and `lspServers` use `paths` plus `exclusive: false` |
| Namespacing | Components should be exposed as `open-plugin-feature-showcase:<name>` |
| `${PLUGIN_ROOT}` expansion | Hook commands and MCP server configuration use `${PLUGIN_ROOT}` |
| Hook events | Core and extended hook event examples are in `hooks/hooks.json` |
| Hook action types | `command`, `prompt`, and `agent` actions are all represented |

## Validation

Run the lightweight local checks:

```sh
python3 -m json.tool .plugin/plugin.json >/dev/null
python3 -m json.tool hooks/hooks.json >/dev/null
python3 -m json.tool .mcp.json >/dev/null
python3 -m json.tool .lsp.json >/dev/null
PLUGIN_ROOT="$PWD" ./scripts/validate-plugin-paths.py
```

The MCP example server is intentionally dependency-free and communicates over stdio using JSON-RPC framing. The LSP examples reference common language-server binaries that users install separately, as required by the Open Plugins LSP component specification.
