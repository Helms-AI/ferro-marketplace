# Ferro ACP

Sends a prompt from one agent to another.

It is a small command that speaks the Agent Client Protocol. Your agent can use it to ask another agent for a second opinion.

**Its launcher also accepts Linux, but the Linux program isn’t in the plugin.** On Linux it stops with an error.

It starts other agents, and they can change files. Use it in a folder that is under version control.

## Install it

```sh
claude plugin marketplace add Helms-AI/ferro-marketplace && claude plugin install ferro-acp@ferro
```

For [Codex](codex) and [Antigravity](antigravity) only the command changes.

## Try this

“Ask Codex to review this function, and compare its answer with yours.”

## Facts

| | |
|---|---|
| Version | 0.1.0 |
| Works on | macOS on Apple silicon |
| Brings | A guide and a command |
| Made from | [`538ab9c`](https://github.com/Helms-AI/ferro-acp/commit/538ab9c) in [Helms-AI/ferro-acp](https://github.com/Helms-AI/ferro-acp) |
