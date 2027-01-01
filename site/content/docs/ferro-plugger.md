# Ferro Plugger

Builds a Ferro app from parts that you can swap.

An app asks for a part, such as a window or a file store. Ferro Plugger puts in the right one for each system when the app is built.

With these tools your agent can check the rules between parts, swap one, and go back.

## Install it

```sh
claude plugin marketplace add Helms-AI/ferro-marketplace && claude plugin install ferro-plugger@ferro
```

For [Codex](codex) and [Antigravity](antigravity) only the command changes.

## Try this

“Check this Ferro app’s parts, and explain each problem.”

## Facts

| | |
|---|---|
| Version | 0.5.0 |
| Works on | macOS on Apple silicon |
| Brings | A guide and 12 tools |
| Made from | [`f51a216`](https://github.com/Helms-AI/ferro-plugger/commit/f51a216) in [Helms-AI/ferro-plugger](https://github.com/Helms-AI/ferro-plugger) |

## All 12 tools

Your agent picks the tool. The descriptions are the plugin’s own.

| Tool | What it does |
|---|---|
| `plugger_analyze` | Analyze ferro-plugger workspace layers and LOC. |
| `plugger_context` | Return token-budgeted @ferro/shell@1 or @ferro/template@1 contract card. |
| `plugger_governance` | Run single-pass AST governance rules (G001-G004). |
| `plugger_audit_ui` | Run unified G001-G004 + A001-A009 + WCAG AA UI audit. |
| `plugger_audit_atomic` | Run pure-Ferro Atomic Design & acyclic layer audit (AT001-AT004). |
| `plugger_scaffold_component` | Scaffold a theme-parameterized 1-component-per-file atomic component. |
| `plugger_scaffold_template` | Scaffold a pure-Ferro @ferro/template@1 app. |
| `plugger_switch` | Switch target provider or template in plugger.lock with SHA-256 receipt. |
| `plugger_rollback` | Idempotently restore plugger.lock from a SHA-256 receipt. |
| `plugger_verify` | Run governance + ferro check --json --plugger. |
| `plugger_tck` | Build and run @ferro/shell@1 6-check TCK. |
| `plugger_matrix` | Cross-compile hello_shell across macOS/Linux/Win64/WASM32/TUI. |
