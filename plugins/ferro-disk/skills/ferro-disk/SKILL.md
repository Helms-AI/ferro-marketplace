---
name: ferro-disk
description: Inspect macOS disk usage, developer footprints, duplicates, APFS snapshots, and Sentinel daemon status via ferrodisk-mcp, and execute safe two-phase cleanup plans.
---

# Ferro Disk (`ferrodisk-mcp`)

Use the `ferrodisk` MCP server (25 tools + 5 playbooks) to inspect macOS storage, locate large or duplicate files, audit developer build caches, and run guarded cleanup actions.

## Workflow

1. **Read first:** Call `ferro_sentinel_recipes` to see which known caches, models and backups fill this Mac. For large folders that no recipe covers, call `ferro_sentinel_investigate`. It needs an AI model that the user picks: show them the options and never choose for them. When the user decides about a folder, save it with `ferro_sentinel_recipes` `action: remember`. Use `action: allow` only for recipes the user names, and first tell them that the guard will then delete those files for good. Call `ferro_get_dossier`, `ferro_scan_dev_footprints`, `ferro_search_large_files`, `ferro_find_duplicates`, `ferro_scan_cleanup_strata`, or `ferro_check_apfs_snapshots` before recommending deletions.
2. **Plan before mutating:** Call `ferro_plan_cleanup` to produce a single-use plan token and verify safety guard checks.
3. **Execute safely:** Call `ferro_execute_cleanup` with `dry_run: true` first. Only set `dry_run: false` and `confirm: true` after explicit user approval (moves targets to macOS Trash and logs receipts to `history.json`).
4. **Playbooks:** Use `prompts/list` for guided flows (`ferro_low_disk_rescue`, `ferro_dev_environment_cleanup`, `ferro_duplicate_cleanup`, `ferro_system_health_audit`, `ferro_unaccounted_space_detective`).
