# FerroDisk

Shows what fills your disk, and cleans up with care.

It finds big folders, old build output, unused worktrees and files you have twice.

Cleaning takes two steps. First your agent makes a plan that you can read. Then it runs that plan, and only that plan.

With Full Disk Access it sees more folders. It works without.

## Install it

```sh
claude plugin marketplace add Helms-AI/ferro-marketplace && claude plugin install ferro-disk@ferro
```

For [Codex](codex) and [Antigravity](antigravity) only the command changes.

## Try this

“What can I safely delete to get 20 GB back? Show me the plan first.”

## Facts

| | |
|---|---|
| Version | 0.4.0 |
| Works on | macOS on Apple silicon |
| Brings | A guide and 21 tools |
| Made from | [`0630519`](https://github.com/Helms-AI/ferro-disk/commit/0630519) in [Helms-AI/ferro-disk](https://github.com/Helms-AI/ferro-disk) |

## All 21 tools

Your agent picks the tool. The descriptions are the plugin’s own.

| Tool | What it does |
|---|---|
| `ferro_get_dossier` | Read-only summary of root volume space, Full Disk Access status, top home directories, cached screen timestamps, and learned machine memory. |
| `ferro_drill_directory` | Read-only fast Darwin bulk analysis of a directory returning largest child entries and totals. |
| `ferro_scan_dev_footprints` | Read-only audit of Git worktrees (safety-classified), rebuildable build outputs, containers/VMs, ML model weights, and Xcode caches. |
| `ferro_search_large_files` | Read-only search for the largest files under a directory using Darwin bulk scanning. |
| `ferro_find_duplicates` | Read-only exact SHA-256 duplicate file finder using two-phase partial+full hashing. |
| `ferro_scan_cleanup_strata` | Read-only measurement of standard macOS cleanup strata (dev_caches, system_caches, logs, xcode_derived). |
| `ferro_scan_apps_and_startup` | Read-only inventory of installed /Applications bundles and LaunchAgents/LaunchDaemons startup items. |
| `ferro_system_health` | Read-only macOS health diagnostics: Full Disk Access read probe, Spotlight, APFS snapshots, FileVault, SSD SMART, swap pressure, and top processes. |
| `ferro_check_apfs_snapshots` | Read-only inspection of local APFS Time Machine snapshots on the root volume. |
| `ferro_operation_history` | Read-only access to FerroDisk's verified cleanup and dry-run audit receipt ledger. |
| `ferro_help` | Structured help procedures, presets, playbooks, safety invariants, permissions guidance, and harness setup instructions. |
| `ferro_plan_cleanup` | Phase 1 of automated cleanup (read-only): builds a safety-verified plan with sizes, blocked items, and a single-use plan_token. |
| `ferro_execute_cleanup` | Phase 2 of automated cleanup: executes a prior plan_token. |
| `ferro_maintenance_action` | Safe macOS maintenance & permission helpers: verify_permissions, open_fda_settings, flush_dns, or thin_local_snapshots_dry_run. |
| `ferro_memory_manage` | Read or update FerroDisk's on-device Machine Memory (summary, growth_hotspots, mark_keep, mark_prefer_clean). |
| `ferro_sentinel_status` | Read-only Sentinel Disk Protector status: daemon state, SMAppService registration, headroom, active velocity anomalies, profile counts, and pending proposal count. |
| `ferro_sentinel_profiles` | Manage validated 1-to-many Sentinel TOML job profiles (list, get, create, update, toggle, delete). |
| `ferro_sentinel_simulate` | Read-only dry-run simulation of one Sentinel profile or all enabled profiles through all 9 fail-closed safety gates. |
| `ferro_sentinel_generate_profile` | Read-only Generative UI profile builder: generates a validated SentinelJobProfile + typed config_ui controls + canonical TOML from natural language. |
| `ferro_sentinel_proposals` | Inspect, scan for, approve, or dismiss approval-gated self-learning Sentinel proposals in sentinel-proposals.json. |
| `ferro_sentinel_service` | Inspect or toggle the SMAppService.agent background Sentinel service (status, enable, disable). |
