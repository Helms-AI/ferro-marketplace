# FerroMemories

A memory that your agents share, on your own computer.

Your agent saves what it learned: a fix, a decision, a warning. The next session finds it, also in another agent.

It saves short facts, not whole conversations. Old facts can be replaced, so that your agent doesn’t follow last year’s advice.

## Install it

```sh
claude plugin marketplace add Helms-AI/ferro-marketplace && claude plugin install ferro-memories@ferro
```

For [Codex](codex) and [Antigravity](antigravity) only the command changes.

## Try this

“Remember that our tests need Docker running.” Then, in a new session: “Why would our tests fail?”

## Facts

| | |
|---|---|
| Version | 0.1.0 |
| Works on | macOS on Apple silicon |
| Brings | A guide and 20 tools |
| Made from | [`ce14ee2`](https://github.com/Helms-AI/ferro-memories/commit/ce14ee2) in [Helms-AI/ferro-memories](https://github.com/Helms-AI/ferro-memories) |

## All 20 tools

Your agent picks the tool. The descriptions are the plugin’s own.

| Tool | What it does |
|---|---|
| `memories_status` | Brain 4-strata counts, freshness summary, active lens, embedder tier, and Ring 0-3 health. |
| `memories_sync` | Multi-harness discovery & incremental &lt;50ms byte-offset JSONL ingestion. |
| `memories_watch` | Run foreground watcher + REM sleep scheduler, or install/uninstall LaunchAgent. |
| `memories_briefing` | Build &lt;=150-token 1-hop spreading-activation priming cue for active repo/file/error. |
| `memories_search` | Hybrid BM25F + dense + 1-hop graph RRF search returning whole compact cards within budget. |
| `memories_get` | Step-2 progressive disclosure: expand full atom body, citations, and reinforce Hebbian weight. |
| `memories_why` | Retrieve Decision and Architecture rationale atoms for a file, symbol, or topic. |
| `memories_fix` | Retrieve verified FixPlaybook and Gotcha atoms for an error code or symptom. |
| `memories_remember` | Store a typed atom through GuardedPipeline redaction and MemoryRouter. |
| `memories_supersede` | Replace an obsolete atom via causal supersedes edge (marks old atom orphaned/demoted). |
| `memories_pin` | Pin or unpin an atom so it resists exponential synaptic decay. |
| `memories_forget` | Delete a local atom by ID. |
| `memories_graduate` | Draft or write (--write --repo) canonical Rulebook .rules/graduated-&lt;slug>.md. |
| `memories_route_explain` | Run deterministic 4-layer MemoryRouter dry-run and return step-by-step RouteTrace. |
| `memories_sleep` | Run REM Sleep Consolidation: dedupe, decay/prune unpinned orphans, stage Ring 2 airlock. |
| `memories_synapse` | Manage Ring 1-3 Synapse Merkle-DAG, pairing, Airlock, and transports (blocks Ring 0). |
| `memories_tui` | Launch interactive raw-termios ANSI Brain Inspector (JSON summary if non-TTY). |
| `memories_mcp` | Start stdio JSON-RPC 2.0 MCP server exposing all 1:1 FerroMemories verbs. |
| `memories_help_json` | Emit RFC 8259 self-teaching JSON capability, schema, and policy catalog. |
| `memories_help_llms` | Emit compact &lt;2 KB agent cheat sheet for one-shot context priming. |
