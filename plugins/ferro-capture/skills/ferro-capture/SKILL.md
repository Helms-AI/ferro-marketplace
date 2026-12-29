---
name: ferro-capture
description: Capture screens/windows/regions, run offline Vision OCR & QR decoding, redact PII/secrets locally, manage 9 default-enabled OAuth storage providers, and inspect/edit global hotkeys via the ferro-capture CLI or stdio MCP server.
---

# FerroCapture Agent Workflow

1. **Discover capabilities first (1 call):** Run `ferro-capture help --llms` or call `capture_status` / `capture_permissions`.
2. **Respect process-level safety gates:**
   - Never ask to bypass `POLICY_UPLOAD_DISABLED` or `POLICY_AV_DISABLED`; report the actionable `hint` and `fix_command` from the JSON error envelope.
   - Keep `auto_redact_pii` enabled when returning screenshots or OCR text to external models.
3. **Canonical workflows:**
   - Capture & redact: `capture-region` → `ocr-extract` → `redact-scan-pii`
   - Stacktrace context pack: `ocr-extract` → `ai-analyze --mode stacktrace-pack`
   - Storage inspection: `storage-list-providers` (all 9 providers enabled by default)
