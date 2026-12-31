---
name: ferro-designer
description: Manage Claude-modeled .ferro-ds/ design systems, run WCAG 2.1 AA/AAA and 7 contract TCK gates, list detected harnesses alphabetically with latest models first, and orchestrate live 2D/3D Asset Forge workflows via the ferro-designer CLI and stdio MCP server.
---

# Ferro Designer Skill

Use the `ferro-designer` MCP server (or CLI 1:1) to inspect and export design systems, audit palettes, check multi-repo GitHub Projects, and trigger Asset Forge workflows.

## Commands / MCP Tools
- `designer_status` (`ferro-designer status --json`) — version, 7 contracts, targets, execution modes.
- `designer_tck` (`ferro-designer tck --json`) — run all 7 zero-vtable contract TCK suites.
- `ds_get` (`ferro-designer ds-inspect --json --data-dir <dir> --system <id>` or `--template ferro-core`) — inspect 5-section bundle and SHA-256 lock.
- `export_bundle` (`ferro-designer ds-export --target <id> --system <id>` or `--template ferro-core`) — compile to `ferro-ui`, `dtcg-json`, `tailwind-v4`, `react-ts`, `swiftui`, `three-3d`, `html-pdf`, or `gen-ui-catalog`.
- `widget_catalog_export` (`ferro-designer ds-export --target gen-ui-catalog`) — export adaptive widget catalog constraints.
- `router_get` (`ferro-designer router --json`) — list actually detected harnesses alphabetically.
- `gate_audit_wcag` (`ferro-designer gate-audit --json`) — audit all 7 official palettes against WCAG 2.1 AA/AAA.
- `project_list` (`ferro-designer projects --json --data-dir <dir>`) — list linked GitHub Projects from `<data-dir>/projects.json`.
- `forge_object_3d` (requires `--allow-local-3d-tools`) — invoke installed AI harness for live 2D/3D asset generation.

## Safety Defaults
`read_only_default=true`; outbound sync (`--allow-storage-sync`), connector network calls (`--allow-connector-network`), and local harness asset generation (`--allow-local-3d-tools`) require explicit process opt-in.
