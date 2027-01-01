# Ferro Designer

The Ferro Designer plugin gives an AI coding tool the tools of the Ferro Designer studio: design systems, projects and their GitHub repositories, App Designer and Asset Forge. It works with Claude Code, OpenAI Codex, Google Antigravity and Cursor.

## Install

```sh
/plugin install ferro-designer --marketplace Helms-AI/ferro-marketplace
```

## What you get

- **The `ferro-designer` MCP server** (`./runtime/ferro-designer mcp`). It serves every tool of the studio over stdio. `ferro-designer capabilities --json` lists them.
- **The `ferro-designer` skill**, which tells the agent how to work with those tools.

## What you need

- macOS on Apple Silicon. No Windows or Linux runtime is built.
- For the App Designer tools, the Ferro Designer app must be open.
- Storage sync, connector network calls and asset generation are off until you turn them on in the app under **Settings -> CLI / MCP & Audit**.
