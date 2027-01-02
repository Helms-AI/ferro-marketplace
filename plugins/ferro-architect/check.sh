#!/bin/sh
# Run from any directory with jq available. No model or saved project is needed.
set -eu
cd "$(dirname "$0")"
unset FERRO_ARCHITECT_MODEL

for manifest in plugin.json .antigravity-plugin/plugin.json .claude-plugin/plugin.json \
                .codex-plugin/plugin.json .cursor-plugin/plugin.json; do
    jq -e '.name == "ferro-architect" and (.version | test("^[0-9]+\\.[0-9]+\\.[0-9]+$"))' "$manifest" >/dev/null
done
jq -e '.mcpServers["ferro-architect"] | has("type") | not' mcp_config.json >/dev/null
test "$(jq -r .mcpServers .codex-plugin/plugin.json)" = "./.mcp.json"
test "$(jq -r .mcpServers .cursor-plugin/plugin.json)" = "./.cursor-plugin/mcp.json"
grep -Fxq 'name: ferro-architect' skills/ferro-architect/SKILL.md
for config in .mcp.json .cursor-plugin/mcp.json mcp.json mcp_config.json; do
    jq -e '.mcpServers["ferro-architect"] |
      .args[-1] == "mcp" and ((.command == "./runtime/architect") or
      (.command == "/usr/bin/env" and (.args[0] | endswith("}/runtime/architect"))))' "$config" >/dev/null
done

launcher="$PWD/runtime/architect"
catalog=$("$launcher" capabilities --json)
test "$catalog" = "$("$PWD/runtime/ferro-architect" capabilities --json)"
version=$(printf '%s\n' "$catalog" | jq -er '.version')
jq -se --arg version "$version" 'all(.[]; .version == $version)' \
    plugin.json .antigravity-plugin/plugin.json .claude-plugin/plugin.json \
    .codex-plugin/plugin.json .cursor-plugin/plugin.json >/dev/null

# Use a private data folder, so the check never touches saved projects or the open app.
. "$PWD/../scripts/app-session.sh"
FERRO_ARCHITECT_DATA_DIR=$(mktemp -d)
export FERRO_ARCHITECT_DATA_DIR
trap 'stop_app; rm -rf "$FERRO_ARCHITECT_DATA_DIR"' EXIT
if [ -x "$PWD/runtime/architect-macos-arm64" ]; then start_app "$launcher"
else start_app "$PWD/../.build/debug/architect"; fi

# The server must retain the caller's working directory and honor its process-level scan scope.
cd skills
replies=$(FERRO_ARCHITECT_ROOT="$PWD" "$launcher" mcp <<'JSON'
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","clientInfo":{"name":"plugin-check","version":"1"},"capabilities":{}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":2,"method":"tools/list"}
{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"architect_status","arguments":{}}}
{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"architect_analyze","arguments":{"root":"."}}}
{"jsonrpc":"2.0","id":5,"method":"tools/call","params":{"name":"architect_analyze","arguments":{"root":".."}}}
{"jsonrpc":"2.0","id":6,"method":"tools/call","params":{"name":"plugger_analyze","arguments":{"root":"."}}}
{"jsonrpc":"2.0","id":7,"method":"tools/call","params":{"name":"plugger_governance","arguments":{"root":".."}}}
JSON
)
printf '%s\n' "$replies" | jq -se --argjson cli "$catalog" '
    length == 7 and .[0].result.serverInfo == {name:"ferro-architect",version:$cli.version}
    and .[1].result.tools == $cli.tools and ($cli.tools | length == 31)
    and all($cli.tools[]; (.name | test("^(architect|plugger)_")) and (.name | length <= 28))
    and .[2].result.structuredContent.ok == true and .[3].result.structuredContent.ok == true
    and .[4].result.isError == true and .[5].result.structuredContent.ferro_files == 0
    and .[6].result.isError == true' >/dev/null
printf 'Ferro Architect %s plugin checks passed.\n' "$version"
