# Open Plugin v1.0.0 Conformance Checklist

- Manifest is located at `.plugin/plugin.json` or a supported vendor-prefixed metadata directory.
- `.plugin/` contains only `plugin.json`.
- Manifest `name` follows the required character and length constraints.
- Plugin-relative paths start with `./` and do not contain `../` traversal.
- Default component locations remain at the plugin root, not inside `.plugin/`.
- Hook commands use `${PLUGIN_ROOT}` for plugin-internal scripts.
- Hook scripts are executable and include a shebang.
- MCP configuration uses a top-level `mcpServers` object.
- LSP configuration uses server names as top-level keys.
