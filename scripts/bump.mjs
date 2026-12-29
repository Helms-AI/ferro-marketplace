#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

process.chdir(fileURLToPath(new URL("..", import.meta.url)));
const run = (cmd, a, shell = false) =>
  execFileSync(cmd, a, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], shell }).trim();
const git = (...a) => run("git", a);
const cliff = (...a) => run("npx", ["-y", "git-cliff@2.14.2", ...a], process.platform === "win32");
const die = (m) => {
  console.error(m);
  process.exit(1);
};
const dry = process.argv.includes("--dry-run");

if (existsSync(".githooks") && git("config", "--default", "", "core.hooksPath") !== ".githooks") {
  git("config", "core.hooksPath", ".githooks");
}
if (git("status", "--porcelain")) die("uncommitted changes; commit them first");
if (!dry) git("pull", "--ff-only", "--quiet");

let last = "";
try {
  last = git("describe", "--tags", "--abbrev=0", "--match", "v[0-9]*.[0-9]*.[0-9]*");
} catch {
  // first release
}
const log = git("log", "--no-merges", "--format=%s%n%b%x1e", last ? `${last}..HEAD` : "HEAD");
const releasing = log
  .split("\x1e")
  .some((c) => /^\s*((feat|fix|perf|revert)(\([^)]*\))?!?:|[a-z]+(\([^)]*\))?!:)|^BREAKING[ -]CHANGE:/m.test(c));
if (!releasing) {
  console.log(`nothing to release since ${last || "the first commit"}`);
  process.exit(0);
}

const next = cliff("--unreleased", "--bumped-version");
let section = cliff("--unreleased", "--tag", next, "--strip", "all");
const versionFile = ".claude-plugin/marketplace.json";
let cl = existsSync("CHANGELOG.md")
  ? readFileSync("CHANGELOG.md", "utf8")
  : cliff("--unreleased", "--strip", "footer").replace(/\n## \[Unreleased\][\s\S]*/, "\n");
if (!/^## \[Unreleased\]/m.test(cl)) {
  const i = cl.search(/^## /m);
  cl = i < 0 ? `${cl.trimEnd()}\n\n## [Unreleased]\n` : `${cl.slice(0, i)}## [Unreleased]\n\n${cl.slice(i)}`;
}
let notes = "";
cl = cl.replace(/^## \[Unreleased\][^\n]*\n([\s\S]*?)(?=^## |(?![\s\S]))/m, (_, body) => {
  notes = body.trim();
  return "## [Unreleased]\n\n";
});
if (notes) section = section.replace(/\n/, `\n\n${notes}\n`);
if (dry) {
  console.log(`${last || "(no tag)"} -> ${next}\n\n${section}`);
  process.exit(0);
}

const at = cl.search(/^## (?!\[Unreleased\])/m);
writeFileSync(
  "CHANGELOG.md",
  at < 0 ? `${cl.trimEnd()}\n\n${section}\n` : `${cl.slice(0, at)}${section}\n\n${cl.slice(at)}`,
);
const v = next.replace(/^v/, "");
const mpText = readFileSync(versionFile, "utf8");
writeFileSync(versionFile, mpText.replace(/"version":\s*"[^"]+"/, `"version": "${v}"`));
git("add", "CHANGELOG.md", versionFile);
git("commit", "--quiet", "-m", `chore(release): ${next}`);
git("tag", "-a", next, "-m", next);
git("push", "--atomic", "--quiet", "origin", "HEAD", `refs/tags/${next}`);
console.log(`released ${next}`);
