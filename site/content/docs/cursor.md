# Cursor

The marketplace has a catalog for Cursor too.

It is in `.cursor-plugin/marketplace.json`, and points to the same nine folders. Each has a `.cursor-plugin/plugin.json` of its own.

We haven’t tried installing in Cursor for these pages. If you try it, [tell us how it went](https://github.com/Helms-AI/ferro-marketplace/issues).

## Without the catalog

Cursor can start any of the six tool servers by itself. Get the files:

```sh
git clone --depth 1 https://github.com/Helms-AI/ferro-marketplace.git ~/ferro-marketplace
```

Then add a server to `~/.cursor/mcp.json`, with your own path:

```json
{
  "mcpServers": {
    "ferro-disk": {
      "command": "/Users/you/ferro-marketplace/plugins/ferro-disk/runtime/ferrodisk-mcp"
    }
  }
}
```
