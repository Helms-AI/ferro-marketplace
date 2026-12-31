---
name: ferro
description: Use when writing, checking, testing, cross-compiling, or bootstrapping Ferro programs and compiler passes with the self-hosted Ferro toolchain (`ferro check --json`, `ferro test`, `ferro build --target`, `--plugger`).
---

# Ferro Language & Compiler Skill

**Ferro** is an AI-native, zero-GC, self-hosted systems programming language and multi-target compiler (`macos-arm64`, `linux-x86_64`, `linux-aarch64`, `windows-x86_64`, freestanding `wasm32`) written in pure Ferro.

## Core Commands

```sh
# Type-check and emit structured schema_version: 1 diagnostics
ferro check --json path/to/app.ferro

# Run tests
ferro test path/to/app.ferro

# Build native executable for host target
ferro build path/to/app.ferro -o app && ./app

# Cross-compile targets
ferro build --target linux-x86_64 path/to/app.ferro -o app_linux.o
ferro build --target linux-aarch64 path/to/app.ferro -o app_linux_arm64.o
ferro build --target windows-x86_64 path/to/app.ferro -o app_win64.obj
ferro build --target wasm32 path/to/app.ferro -o app.wasm

# Compile-time pluggable OS binding (see ferro-plugger plugin)
ferro build --plugger plugger.lock --target macos-arm64 examples/hello_shell/main.ferro -o hello_shell
```

## Self-Hosting 3-Stage Fixed Point (in `Helms-AI/ferro`)

```sh
./target/release/ferro build compiler/drive -o /tmp/ferro-stage1
/tmp/ferro-stage1 build compiler/drive --emit-llvm /tmp/s2.ll -o /tmp/ferro-stage2
/tmp/ferro-stage2 build compiler/drive --emit-llvm /tmp/s3.ll -o target/release/ferro
cmp -s /tmp/s2.ll /tmp/s3.ll && echo "0-byte self-hosting fixed point"
```

## Engineering Invariants

- **100% pure Ferro core:** Write compilers, libraries, contracts, CLIs, and tests in `.ferro` — zero `.c`, `.h`, `.rs`, `.py`, `.sh`, `.js`, or `.ts` in core source directories.
- **Zero vtables:** Use explicit named structs, enums, `trait`/`impl`, and monomorphized generic functions (`fn f<T: Trait>(...)`).
- **Repository segregation:** Keep application, UI, plugger, desktop, capture, ACP, and harness-detection code out of `Helms-AI/ferro`. Keep 0 `.blood` files in `Helms-AI/ferro` (`ferro ratchet --metric == 0`); the frozen Blood reference oracle lives strictly in sibling `Helms-AI/blood` (`../blood` / `FERRO_BLOOD_REPO`).
- **Strict TDD:** Write failing positive and adversarial tests first, then run `ferro check --json .` and `ferro test .` before opening a PR.
- **Centralized CI:** Ferro repositories use only a thin `.github/workflows/ferro.yml` caller referencing `Helms-AI/ferro-workflows@v1`.
