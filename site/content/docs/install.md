# Install

Add the marketplace once. Then install any plugin by name.

## Claude Code

```sh
claude plugin marketplace add Helms-AI/ferro-marketplace && claude plugin install ferro-desktop@ferro
```

## Codex

```sh
codex plugin marketplace add Helms-AI/ferro-marketplace && codex plugin add ferro-desktop@ferro
```

## Antigravity

```sh
git clone --depth 1 https://github.com/Helms-AI/ferro-marketplace.git && agy plugin install ./ferro-marketplace/plugins/ferro-desktop
```

Put any of the [nine names](choose) in place of `ferro-desktop`. Start a new session after that, so that your agent sees the plugin.

## All nine at once

```sh
claude plugin marketplace add Helms-AI/ferro-marketplace && for p in ferro ferro-acp ferro-capture ferro-designer ferro-desktop ferro-disk ferro-harness-detection ferro-memories ferro-plugger; do claude plugin install $p@ferro; done
```

Most people want two or three. Each plugin gives your agent more to read, so add what you use.

## Check it

```sh
claude plugin list
```

For Codex it is `codex plugin list`, and for Antigravity `agy plugin list`.

We ran each of these lines in an empty account on a Mac, on 1 January 2027.
