# Use a plugin

You don’t call the tools yourself. Say what you want.

After you install a plugin, start a new session and ask:

| Plugin | Try this |
|---|---|
| `ferro-desktop` | “Open TextEdit, and write a shopping list.” |
| `ferro-designer` | “Make a design system with a blue accent, and check the contrast.” |
| `ferro-memories` | “Remember that the staging database is read-only.” |
| `ferro-capture` | “Take a picture of this window, and read the error in it.” |
| `ferro-disk` | “What takes the most space in my home folder? Don’t delete anything.” |
| `ferro` | “Write a small Ferro program that counts words, and test it.” |
| `ferro-harness-detection` | “Which coding agents are on this Mac?” |

## The first time

macOS may ask you to allow something:

- `ferro-desktop` needs Accessibility, and Screen Recording for pictures.
- `ferro-capture` needs Screen Recording.
- `ferro-disk` sees more with Full Disk Access.

The permission goes to the app that your agent runs in, such as Terminal.

## If nothing happens

1. Start a new session.
2. In Claude Code, type `/mcp`. The plugin’s server should be connected.
3. Name the plugin in your request: “Use ferro-disk to…”
