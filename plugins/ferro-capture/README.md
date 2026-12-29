# FerroCapture Universal Plugin (`ferro-capture@helms-ai`)

Exposes 1:1 CLI & stdio JSON-RPC 2.0 MCP access to **FerroCapture** across **Antigravity**, **Claude Code**, **Codex**, **Cursor**, and **Agent Plugins** clients.

- **AI-Native CLI Help:** Run `./runtime/ferro-capture help --llms` (`< 2 KB` context card) or `./runtime/ferro-capture help --json` (RFC 8259 tool schemas & workflows).
- **Distinct Binaries:** `ferro-capture-core` is the pure-Ferro MVU core; `ferro-capture` is this native CLI/MCP launcher; the external `ferro` compiler (`Helms-AI/ferro`) is read-only and never modified.
- **Process-Level Safety Gates:** PII auto-redaction is ON by default; cloud uploads and mic/camera remain OFF unless explicitly enabled via Settings or CLI opt-in (`--allow-upload`, `--allow-av`).
