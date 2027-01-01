# What is inside a plugin

A folder with up to three things in it.

| Part | What it does | In |
|---|---|---|
| A guide | Tells your agent when and how to use the rest | All nine |
| A program | Does the work on your computer | Eight |
| A tool server | Lets your agent call the program directly | Six |

## The folder

```text
plugins/ferro-disk/
  .claude-plugin/plugin.json
  .codex-plugin/plugin.json
  .cursor-plugin/plugin.json
  .antigravity-plugin/plugin.json
  .mcp.json
  skills/ferro-disk/SKILL.md
  runtime/ferrodisk-mcp
  .vendored-from
```

The same folder works in four agents. Each reads its own small file, and all of them name the same version.

## Nothing else to install

The programs are ready to run. They don’t need Node.js, and nothing is downloaded at the first start. One needs Python 3: `ferro-capture` on Linux.

## How big

The largest is `ferro-designer`, at about 17 MB. `ferro` is 32 KB.
