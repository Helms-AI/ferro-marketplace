# How a plugin gets here

Every change is a pull request. Most are made by a program.

1. A plugin’s own repository merges a new version.
2. Its checks build the program, test it and validate the plugin.
3. They open a pull request here, such as `feat: deploy ferro-capture 0.3.0`.
4. The checks here run. A person merges it.
5. You get it at your next update.

Nobody edits the files in `plugins/` by hand. A fix goes to the plugin’s own repository.

## The rules for a folder

- All four `plugin.json` files name the same plugin and version.
- `.vendored-from` names that version and its commit.
- The plugin is in both catalogs, without a version there.
- There is no `bin` folder, because claude.ai refuses plugins that have one.

## Check the whole marketplace

You need Node.js:

```sh
git clone https://github.com/Helms-AI/ferro-marketplace.git && cd ferro-marketplace && node scripts/vendor.mjs verify-catalog --marketplace .
```

## Add your own

This marketplace has Helms AI’s plugins only. To make one of your own, the layout of [a plugin folder](inside-a-plugin) is a good start.
