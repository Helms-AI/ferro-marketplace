# Ferro Architect plugin

The plugin connects terminal agents to the Ferro Architect app, which answers their MCP requests. Install the app first. The plugin opens it in the background when it is closed. It includes manifests for Claude Code, Codex, Cursor, Antigravity and Agent Plugins. The bundled runtime targets Apple silicon on macOS 14 or later.

From the source checkout, run `ferro-kit build`. The finished plugin is in `dist/ferro-architect/plugin`. For a debug build, run `swift build` followed by `sh scripts/build-governance.sh .build/debug/architect-governance`. The launcher prefers the packaged CLI. The former `runtime/ferro-architect` path remains an alias.

```sh
plugin/runtime/architect capabilities --json
plugin/runtime/architect analyze --root . --json
plugin/runtime/architect plugger context dashboard --json
sh plugin/check.sh
```

For a manual stdio connection, run the absolute path to `plugin/runtime/architect` with the argument `mcp`. The server ID remains `ferro-architect`. The check script needs `jq` and compares CLI discovery with a live MCP session.

## Run Plugger operations

The same server includes all 15 `plugger_*` tools. A call to `plugger_audit_ui` corresponds to `architect plugger audit-ui`. Inspect `structuredContent.violations` even when `isError` is true. A failing audit still contains useful findings. Detach the older Plugger server from the same client when switching to this one to avoid duplicate tool names.

Inspection and previews run at once. These operations wait until a person chooses **Approve once** in the app:

- Component and application scaffolding, provider or template changes and receipt rollback
- Compiler checks, matrix builds and execution of the built application for the conformance suite

A request without an answer is refused after five minutes. The client may give up sooner, so approve promptly. Approve builds only for code you trust, because a compiler can have effects beyond the repository. `FERRO_ARCHITECT_ALLOW_WRITES` and `FERRO_ARCHITECT_ALLOW_BUILDS` no longer have any effect.

Set `FERRO_BIN` in the client’s MCP settings to choose the Ferro compiler. The approval shows its path.

Use `FERRO_ARCHITECT_ROOT` to scope filesystem inputs. Relative Plugger roots start there. The selected repository becomes the base for `lock`, `app` and `out`. Preview a change with `plugger_plan`, then choose one of `plugger_switch` or `plugger_apply`. Keep its `receipt_id` for `plugger_rollback`. Repository operations do not use project request IDs.

## Choose a model

The CLI defaults to built-in guidance. MCP questions use the model chosen in the app, until the app quits. A model set in the client’s own MCP `env` takes precedence. Without either, answers use built-in guidance.

| Environment variable | Effect |
| --- | --- |
| `FERRO_ARCHITECT_ROOT` | Sets the allowed directory for MCP scans. Defaults to the folder where the client starts. Set it to the intended checkout when the harness starts elsewhere. |
| `FERRO_ARCHITECT_DATA_DIR` | Stores local project revisions and messages. Defaults to `~/Library/Application Support/Ferro Architect/`. A separate folder opens its own copy of the app. Set it separately per trust boundary. Scan scope does not isolate saved history. |
| `FERRO_ARCHITECT_MODEL` | Uses an installed local Ollama model on `127.0.0.1:11434` without Harness Detection. |
| `FERRO_ARCHITECT_ROUTE` | Selects an exact Harness Detection `routeId`. Takes precedence over `FERRO_ARCHITECT_MODEL`. |
| `FERRO_ARCHITECT_EFFORT` | Optional effort listed for the selected route. Omit to use the harness default. |

For a route, install Node.js 22 or newer and Harness Detection 0.7.0 in the Codex or Claude plugin cache. Use Harness Detection’s `hd_list_models` with `view: "picker"`, `include_effort: true` and `mode: "cache-only"`. Use `mode: "auto"` with `harness_ids` set to the desired harness to recheck missing or stale results. Copy the full `routeId`, including empty fields. This example checks the selection for a Claude installation that reports the `opus` alias.

```sh
FERRO_ARCHITECT_ROUTE='claude||opus|' plugin/runtime/architect status --json
```

`status` reports configuration. Consultations verify the route and effort. Use a signed-in Claude Code or Codex CLI, Pi with Anthropic, OpenAI or OpenAI Codex, or local Ollama. OpenCode stays disabled because the adapter cannot reliably disable its tools. An invalid route or unsupported effort stops the request. Hosted providers receive your question, brief details, plan, survey highlights, recent messages and any referenced output.

## Ask about the folder you are in

`architect_ask` needs only a question. It surveys the folder where the client runs, or the one in `root`, and cites the files it used. A project saved for that folder adds its plan and notes. The answer is not saved.

```json
{"name": "architect_ask", "arguments": {"question": "What depends on ArchitectureKit?"}}
```

If you chose a hosted model, it receives the question and the survey highlights. Built-in guidance keeps everything on this Mac.

## Ask, post and reopen

Use `consult` or `architect_consult` with a question such as “Draw a diagram. Show the dependencies of Storage.” Read `answer` and the optional `presentation` in JSON. The archive saves structured replies with their answer events. Reopen them in **Outputs** on the Mac or read them with `progress` or `architect_progress`. Use `converse` or `architect_converse` to post a note without requesting an answer.

For a model follow-up, use `consult --cursor N` or pass `cursor` to `architect_consult`, where N is the cursor of an answer containing a presentation on the same revision. By default, the model receives context from the latest output on that revision. Built-in guidance still uses the plan and survey. On `progress`, the cursor means “return events after this point.”

The [skill](skills/ferro-architect/SKILL.md) covers briefs, evidence, review notes and handoff. The CLI can export to a new directory with `handoff --project <slug> --revision <number> --out <folder>`. Check notes and file names before sharing an export.
