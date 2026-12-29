# Helms AI Ferro Plugin Marketplace

[Helms-AI/ferro-marketplace](https://github.com/Helms-AI/ferro-marketplace) is the universal plugin marketplace for the **Ferro** programming language ecosystem.
The catalog is named **`ferro`**. Add `Helms-AI/ferro-marketplace` once and select plugins with `@ferro`.

Supports **Claude Code**, **OpenAI Codex**, **Google Antigravity**, and **Cursor** from the same vendored plugin directories.

## Install

### Claude Code

```sh
claude plugin marketplace add Helms-AI/ferro-marketplace
claude plugin install ferro-plugger@ferro
```

### Codex

```sh
codex plugin marketplace add Helms-AI/ferro-marketplace
codex plugin add ferro-plugger@ferro
```

### Antigravity

```sh
git clone https://github.com/Helms-AI/ferro-marketplace.git
cd ferro-marketplace
agy plugin validate ./plugins/ferro-plugger
agy plugin install ./plugins/ferro-plugger
```

### Cursor

The [Cursor catalog](.cursor-plugin/marketplace.json) points to the same `plugins/<name>` directories as the [Claude catalog](.claude-plugin/marketplace.json).

## Wave 1 Plugins

| Plugin | Version | Surface | Purpose |
| --- | --- | --- | --- |
| [ferro](plugins/ferro/) | `0.2.0` | Skill | Ferro language and self-hosted compiler guidance (CLI, cross-targets, `--plugger`, pure-Ferro invariants). |
| [ferro-acp](plugins/ferro-acp/) | `0.1.0` | CLI + Skill | Pure-Ferro Agent Client Protocol JSON-RPC 2.0 NDJSON transport CLI (`@ferro/acp-transport@1`). |
| [ferro-capture](plugins/ferro-capture/) | `0.2.0` | CLI + MCP + Skill | Local-first screen capture, offline Vision OCR, PII redaction, and AI-native CLI/MCP. *(Initial local snapshot; auto-vendors once GitHub repo is provisioned.)* |
| [ferro-desktop](plugins/ferro-desktop/) | `0.53.0` | CLI + MCP + Skill | Cross-platform accessibility-first desktop & browser control (`macos-arm64`, `linux-aarch64`, `windows-x86_64`). Migrated from `Helms-AI/marketplace`. |
| [ferro-harness-detection](plugins/ferro-harness-detection/) | `0.1.0` | CLI + Skill | Pure-Ferro local AI CLI & coding-agent harness discovery (16-harness catalog, `@ferro/harness-discovery@1`). |
| [ferro-plugger](plugins/ferro-plugger/) | `0.2.0` | CLI + 8-tool MCP + Skill | AI-native pluggable microkernel and `ferro-architect` CLI/MCP server (`plugger_*`). |

## Centralized CI & Automated Vendoring

Every Ferro repository uses a single thin `.github/workflows/ferro.yml` caller delegating to [Helms-AI/ferro-workflows](https://github.com/Helms-AI/ferro-workflows) (`@v1`).
Plugin repositories call `ferro-ci-plugin.yml@v1` (or `ferro-ci-desktop.yml@v1` for `ferro-desktop`), which automatically builds, tests, strict-validates, and opens a `feat|fix: deploy <name> <version>` pull request here on merges to `main`.

Never hand-edit vendored plugin files in `plugins/<name>/`; make changes in the source repository and bump the plugin version across all 5 manifests (`.claude-plugin/plugin.json`, `.codex-plugin/plugin.json`, `.antigravity-plugin/plugin.json`, `.cursor-plugin/plugin.json`, `plugin.json`).

## Local Verification

```sh
node --test test/vendor.test.mjs
node scripts/vendor.mjs verify-catalog --marketplace .
claude plugin validate --strict .claude-plugin/marketplace.json
for p in plugins/*/; do claude plugin validate --strict "$p"; agy plugin validate "$p"; done
```
