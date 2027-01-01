# Is it safe?

A plugin runs programs on your computer, as you. Look before you install.

## What you can check

- **Where it came from.** Each folder has a `.vendored-from` file with the version and the commit it was made from. All the source is public.
- **What it says to your agent.** Read `skills/<name>/SKILL.md`. It is plain text.
- **What starts.** `.mcp.json` names the one program that your agent runs.

```sh
git clone --depth 1 https://github.com/Helms-AI/ferro-marketplace.git && cat ferro-marketplace/plugins/ferro-disk/.vendored-from
```

## The programs aren’t signed by Apple’s rules

They have no developer signature, and Apple hasn’t checked them. If your company only allows signed programs, they won’t start. You can build each one from its own source instead.

## What they can reach

They can do what you can do. macOS still asks before one of them reads your screen or controls other apps.

Three are worth extra care:

- `ferro-desktop` can press any button that you can.
- `ferro-disk` can delete files, after you agree to a plan.
- `ferro-acp` starts other agents.

Your agent asks before it uses a tool, unless you have turned that off.

## Report a problem

Open an issue at [Helms-AI/ferro-marketplace](https://github.com/Helms-AI/ferro-marketplace/issues). Issues are public, and there is no private way to report yet. If others could misuse what you found, write only that you want to report a security problem, and leave out the details.
