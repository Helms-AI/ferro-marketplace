# Claude Code

Add, update, pause and remove.

| To | Run |
|---|---|
| Add the marketplace | `claude plugin marketplace add Helms-AI/ferro-marketplace` |
| Install a plugin | `claude plugin install ferro-disk@ferro` |
| See what you have | `claude plugin list` |
| Look for new versions | `claude plugin marketplace update ferro` |
| Take a new version | `claude plugin update ferro-disk@ferro` |
| Pause a plugin | `claude plugin disable ferro-disk@ferro` |
| Remove a plugin | `claude plugin uninstall ferro-disk@ferro` |
| Remove the marketplace | `claude plugin marketplace remove ferro` |

**Update the marketplace first**, then the plugin. Start a new session after a change.

You can do the same inside a session, with `/plugin`.

## For a whole team

Add `--scope project` to the install line. The choice is then saved in the project’s `.claude/settings.json`, and the people you share it with are asked to install it.
