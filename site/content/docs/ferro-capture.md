# FerroCapture

Screenshots, and the text in them.

It takes a picture of a screen, a window or an area. It reads the text in it on your own computer, and can cover names, keys and addresses before you share it.

**On a Mac, it needs Screen Recording.** Allow it for the app that your agent runs in.

## Install it

```sh
claude plugin marketplace add Helms-AI/ferro-marketplace && claude plugin install ferro-capture@ferro
```

For [Codex](codex) and [Antigravity](antigravity) only the command changes.

## Try this

“Take a picture of the front window, hide any email addresses, and save it on my desktop.”

## Facts

| | |
|---|---|
| Version | 0.3.0 |
| Works on | macOS on Apple silicon, Linux on x64, Windows on x64 |
| Brings | A guide and 37 tools |
| Made from | [`eb99dba`](https://github.com/Helms-AI/ferro-capture/commit/eb99dba) in [Helms-AI/ferro-capture](https://github.com/Helms-AI/ferro-capture) |

## All 37 tools

Your agent picks the tool. The descriptions are the plugin’s own.

| Tool | What it does |
|---|---|
| `capture_status` | Return runtime version, vault counts, replay state, and policy flags. |
| `capture_permissions` | Check macOS Screen Recording and audio permissions. |
| `capture_list_displays` | List active displays with logical dimensions and Retina scale. |
| `capture_list_windows` | List visible on-screen windows with IDs and bounds. |
| `capture_region` | Capture a screen region to the local vault (optional x,y,w,h). |
| `capture_window` | Capture a window by window ID or interactively. |
| `capture_display` | Capture the primary display to the local vault. |
| `record_start` | Start ScreenCaptureKit VideoToolbox recording (video-only by default; mic/camera require allow_av). |
| `record_stop` | Stop active recording session, finalize MP4 via AVAssetWriter, and index in Local Vault. |
| `record_status` | Inspect active recording session and rolling replay buffer state. |
| `replay_save` | Save the rolling replay ring buffer retroactively to a hardware-encoded MP4 in Local Vault. |
| `scroll_stitch` | Stitch sequential scrolling frames with FNV-1a sticky-header deduplication into a PNG. |
| `studio_export` | Render and export an image via ImageStudioRenderer with optional Vision PII auto-redaction. |
| `video_silence_trim` | Detect silent pauses via AVAssetReader PCM RMS and export a non-destructively trimmed MP4. |
| `video_reframe` | Compute cursor-aware crop rect or export reframed MP4 (9:16/1:1/4:5/16:9). |
| `vault_sessions` | Group local vault captures into app-based Smart Sessions. |
| `vault_diff` | Compute OCR and metadata diff between two vault entries. |
| `ai_build_pipeline` | Build a conflict-free ShareX-style pipeline from plain English. |
| `ocr_extract` | Run offline Apple Vision OCR on an image file. |
| `qr_decode` | Decode QR codes and barcodes offline using Apple Vision. |
| `redact_scan_pii` | Detect and mask API keys, tokens, emails, and IPv4 addresses locally. |
| `vault_search` | Search local vault entries by filename, app, OCR text, or tag. |
| `vault_get` | Fetch a single local vault entry by ID. |
| `vault_tag` | Attach comma-separated tags to a local vault entry. |
| `vault_delete` | Move a vault entry to Trash and remove from index. |
| `storage_list_providers` | List all 9 default-enabled @ferro/storage@1 providers and scopes. |
| `storage_upload` | Upload a vault entry via StorageUploadService and Keychain credentials (opt-in policy). |
| `storage_queue_status` | Inspect pending offline DLQ upload count and recent receipts. |
| `storage_retry_dlq` | Retry queued offline uploads through live provider adapters. |
| `pipeline_list` | List persisted automation pipelines from pipelines.json (with defaults). |
| `pipeline_run` | Execute a persisted pipeline end-to-end (cloud upload step gated by --allow-upload). |
| `hotkeys_list` | List all 23 global hotkey bindings from persisted hotkeys.json and conflict status. |
| `hotkeys_set` | Update and persist a global shortcut binding in hotkeys.json. |
| `hotkeys_preset` | Switch and persist keymap preset (ferro/macos/cleanshot/sharex) in hotkeys.json. |
| `settings_get` | Read persisted app settings from settings.json (all fields or a single --key). |
| `settings_set` | Validate and atomically persist a typed setting in settings.json. |
| `ai_analyze` | Analyze text or image via local Ollama with deterministic offline fallback. |
