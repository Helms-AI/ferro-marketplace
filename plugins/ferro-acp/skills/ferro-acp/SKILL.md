---
name: ferro-acp
description: Use when sending structured JSON-RPC 2.0 NDJSON prompts to peer coding agents (`opencode`, `claude-agent-acp`, `codex-acp`, `claude`, `codex`, `gemini`) via the bundled `ferro-acp` pure-Ferro CLI implementing `@ferro/acp-transport@1`.
---

# Ferro ACP

Clean-room, 100% pure-Ferro, zero-vtable Agent Client Protocol transport implementing `@ferro/acp-transport@1`.

## Commands

```sh
# Scripted transport smoke test
./runtime/ferro-acp prompt --harness opencode --text "hello" --mode scripted --json

# Live stdio ACP transport
./runtime/ferro-acp prompt --harness opencode --text "summarize changes" --mode stdio --cwd . --json

# CLI JSON fallback mode
./runtime/ferro-acp prompt --harness claude --text "check status" --mode cli-json --json
```
