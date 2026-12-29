---
name: ferro-harness-detection
description: Use when discovering locally installed AI coding CLIs and harnesses (16-harness catalog, ACP readiness, zero secret reads) using the bundled `ferro-harness-detect` pure-Ferro binary.
---

# Ferro Harness Detection

Pure-Ferro, zero-vtable local AI CLI & harness discovery implementing `@ferro/harness-discovery@1`.

## Commands

```sh
# Check current detected harnesses
./runtime/ferro-harness-detect status --json

# Force live PATH / config dir / macOS .app scan
./runtime/ferro-harness-detect scan --json

# List ACP-ready harnesses
./runtime/ferro-harness-detect acp-ready --json
```

## Security Boundary

Never reads API keys, auth tokens, `.env` files, credential files, or MCP `env` maps.
