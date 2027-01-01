# Ferro

Teaches your agent the Ferro language.

Ferro is a programming language for native programs. Few models have seen much of it, so they guess. This plugin gives your agent the rules, the commands and the usual mistakes.

It is a guide only. **Install the compiler too:**

```sh
mkdir -p ~/.local/bin && curl -fsSL https://github.com/Helms-AI/ferro/releases/download/v0.5.2/ferro-v0.5.2-macos-arm64.tar.gz | tar -xz -C ~/.local/bin ferro ferro-pkg && ~/.local/bin/ferro --version
```

## Install it

```sh
claude plugin marketplace add Helms-AI/ferro-marketplace && claude plugin install ferro@ferro
```

For [Codex](codex) and [Antigravity](antigravity) only the command changes.

## Try this

“Write a Ferro program that reads a CSV file and adds up one column. Check it and test it.”

## Facts

| | |
|---|---|
| Version | 0.5.2 |
| Works on | Any, because it is only text |
| Brings | A guide |
| Made from | [`dfcd5e1`](https://github.com/Helms-AI/ferro/commit/dfcd5e1) in [Helms-AI/ferro](https://github.com/Helms-AI/ferro) |
