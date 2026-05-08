---
name: manifest-explainer
description: Explain Open Plugin manifest fields and how custom component paths supplement default discovery.
---

# Manifest Explainer

Use this skill when the user asks what a field in `.plugin/plugin.json` means.

Emphasize that component path fields supplement default directories unless an object form sets `exclusive: true`. In this example `exclusive` is `false`, so the default root component directories and the custom manifest paths are both available.
