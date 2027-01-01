import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { chmodSync, copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");

test("bump commits the release without tagging or pushing it", (t) => {
  const root = mkdtempSync(join(tmpdir(), "marketplace-bump-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const origin = join(root, "origin.git");
  const repo = join(root, "repo");
  const bin = join(root, "bin");
  const env = { ...process.env, PATH: `${bin}:${process.env.PATH}` };
  const run = (/** @type {string} */ cwd, /** @type {string} */ cmd, /** @type {string[]} */ ...args) =>
    execFileSync(cmd, args, { cwd, env, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();

  run(root, "git", "init", "-q", "--bare", "-b", "main", origin);
  run(root, "git", "clone", "-q", origin, repo);
  run(repo, "git", "checkout", "-q", "-B", "main");
  run(repo, "git", "config", "user.name", "t");
  run(repo, "git", "config", "user.email", "t@example.invalid");
  for (const dir of [bin, join(repo, "scripts"), join(repo, ".claude-plugin")]) mkdirSync(dir);
  // Stands in for `npx git-cliff`, so the test needs no network.
  writeFileSync(
    join(bin, "npx"),
    `#!/bin/sh\ncase "$*" in *--bumped-version*) echo v0.2.0 ;; *) printf '## [0.2.0]\\n\\n- a plugin\\n' ;; esac\n`,
  );
  chmodSync(join(bin, "npx"), 0o755);
  copyFileSync(join(ROOT, "scripts/bump.mjs"), join(repo, "scripts/bump.mjs"));
  writeFileSync(join(repo, ".claude-plugin/marketplace.json"), '{"metadata": {"version": "0.1.0"}}\n');
  writeFileSync(join(repo, "CHANGELOG.md"), "# Changelog\n\n## [Unreleased]\n\n## [0.1.0]\n");
  run(repo, "git", "add", "-A");
  run(repo, "git", "commit", "-qm", "feat: deploy a plugin");
  run(repo, "git", "push", "-q", "-u", "origin", "main");
  const main = run(repo, "git", "rev-parse", "HEAD");

  run(repo, "node", "scripts/bump.mjs");

  assert.equal(run(repo, "git", "log", "-1", "--format=%s"), "chore(release): v0.2.0");
  assert.equal(run(repo, "git", "rev-parse", "HEAD~1"), main);
  assert.match(readFileSync(join(repo, ".claude-plugin/marketplace.json"), "utf8"), /"version": "0\.2\.0"/);
  assert.match(readFileSync(join(repo, "CHANGELOG.md"), "utf8"), /\[Unreleased\]\n\n## \[0\.2\.0\]\n\n- a plugin\n\n## \[0\.1\.0\]/);
  assert.equal(run(repo, "git", "tag", "-l"), "");
  assert.equal(run(origin, "git", "rev-parse", "main"), main);
});
