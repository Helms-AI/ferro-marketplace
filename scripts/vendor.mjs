#!/usr/bin/env node
// @ts-check
/**
 * Vendors universal Ferro plugins (Claude Code, Codex, Antigravity, Cursor)
 * from source repositories into Helms-AI/ferro-marketplace.
 *
 * Subcommands:
 *   plan           --source <plugin dir> --marketplace <dir>
 *   vendor         --source <plugin dir> --marketplace <dir> --sha <commit> [--skip-build] [--skip-validate] [--skip-agy]
 *   verify-catalog --marketplace <dir>
 *
 * @typedef {{ name: string, version: string, description?: string }} PluginManifest
 * @typedef {{ enabled?: boolean, build?: string, test?: string, output: string[] }} VendorSpec
 * @typedef {{ manifest: PluginManifest, spec: VendorSpec, hasCursor: boolean }} PluginSource
 * @typedef {{ name: string, source: string, description?: string, version?: string }} CatalogEntry
 * @typedef {{ name: string, owner?: { name: string }, metadata?: Record<string, unknown>, plugins: CatalogEntry[] }} Catalog
 * @typedef {{ name: string, version: string, previous: string, action: "vendor" | "skip", type: "feat" | "fix" }} PlanResult
 * @typedef {{ ok: boolean, plugins: string[], errors: string[] }} VerifyCatalogResult
 */

import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  renameSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { execFileSync } from "node:child_process";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { pathToFileURL } from "node:url";

const ALL_MANIFEST_PATHS = [
  ".claude-plugin/plugin.json",
  ".codex-plugin/plugin.json",
  ".antigravity-plugin/plugin.json",
  ".cursor-plugin/plugin.json",
  "plugin.json",
];

/** @param {string} msg @returns {never} */
function fail(msg) {
  throw new Error(`vendor: ${msg}`);
}

/** @param {string} file @returns {PluginManifest} */
function readOneManifest(file) {
  /** @type {PluginManifest} */
  const manifest = JSON.parse(readFileSync(file, "utf8"));
  if (typeof manifest?.name !== "string" || !/^[a-z0-9][a-z0-9_-]*$/.test(manifest.name)) {
    fail(`${file} needs a valid plugin name`);
  }
  if (typeof manifest.version !== "string" || !/^\d+\.\d+\.\d+$/.test(manifest.version)) {
    fail(`${file} needs a semver version like 1.2.3`);
  }
  if (manifest.description !== undefined && typeof manifest.description !== "string") {
    fail(`${file} description must be a string`);
  }
  return manifest;
}

/**
 * Read primary Claude manifest and verify every other present harness manifest agrees on name/version.
 * @param {string} dir
 * @returns {PluginManifest}
 */
function readAndVerifyManifests(dir) {
  const claudeFile = join(dir, ".claude-plugin", "plugin.json");
  if (!existsSync(claudeFile)) {
    fail(`${claudeFile} is required`);
  }
  const primary = readOneManifest(claudeFile);

  for (const rel of ALL_MANIFEST_PATHS) {
    if (rel === ".claude-plugin/plugin.json") continue;
    const full = join(dir, rel);
    if (!existsSync(full)) continue;
    const m = readOneManifest(full);
    if (m.name !== primary.name) {
      fail(`manifest name mismatch in ${rel}: "${m.name}" !== "${primary.name}"`);
    }
    if (m.version !== primary.version) {
      fail(`manifest version mismatch in ${rel}: "${m.version}" !== "${primary.version}"`);
    }
  }
  return primary;
}

/** @param {string} dir @returns {PluginSource} */
function readSource(dir) {
  const specFile = join(dir, "vendor.json");
  if (!existsSync(specFile)) fail(`missing ${specFile}`);
  const manifest = readAndVerifyManifests(dir);
  /** @type {VendorSpec} */
  const spec = JSON.parse(readFileSync(specFile, "utf8"));
  if (!Array.isArray(spec?.output) || spec.output.length === 0) {
    fail(`${specFile} needs a non-empty "output" array`);
  }
  if (spec.enabled !== undefined && typeof spec.enabled !== "boolean") {
    fail(`${specFile} "enabled" must be a boolean`);
  }
  if (spec.enabled === false) {
    fail(`${specFile} has "enabled": false`);
  }
  for (const command of [spec.build, spec.test]) {
    if (command !== undefined && typeof command !== "string") {
      fail(`${specFile} build and test must be strings`);
    }
  }
  for (const p of spec.output) {
    if (typeof p !== "string" || !p) fail(`output paths must be non-empty strings`);
    if (p.startsWith("/") || p.split("/").includes("..")) {
      fail(`output path "${p}" must stay inside the plugin`);
    }
    if (p === "bin" || p.startsWith("bin/")) {
      fail(`output path "${p}": claude.ai refuses plugins with a bin/ folder`);
    }
  }
  const hasCursor =
    spec.output.includes(".cursor-plugin") &&
    existsSync(join(dir, ".cursor-plugin", "plugin.json"));
  return { manifest, spec, hasCursor };
}

/** @param {string} market @param {string} name @returns {string | null} */
function vendoredVersion(market, name) {
  const f = join(market, "plugins", name, ".vendored-from");
  if (!existsSync(f)) return null;
  const tag = readFileSync(f, "utf8").trim().split(/\s+/)[0] ?? "";
  const m = /^v?(\d+\.\d+\.\d+)/.exec(tag);
  return m?.[1] ?? null;
}

/** @param {string | null} previous @param {string} version @returns {"feat" | "fix"} */
function commitType(previous, version) {
  if (!previous) return "feat";
  return previous.split(".").slice(0, 2).join(".") === version.split(".").slice(0, 2).join(".")
    ? "fix"
    : "feat";
}

/**
 * Plan whether a plugin needs vendoring into the marketplace.
 * @param {string} srcDir
 * @param {string} market
 * @returns {PlanResult}
 */
export function planPlugin(srcDir, market) {
  const { manifest } = readSource(resolve(srcDir));
  const previous = vendoredVersion(resolve(market), manifest.name);
  const action = previous === manifest.version ? "skip" : "vendor";
  return {
    name: manifest.name,
    version: manifest.version,
    previous: previous ?? "",
    action,
    type: commitType(previous, manifest.version),
  };
}

/** @param {string} cmd @param {string[]} argv @param {string} cwd */
function run(cmd, argv, cwd) {
  execFileSync(cmd, argv, { cwd, stdio: "inherit" });
}

/** @param {string} cmd @returns {boolean} */
function hasBinary(cmd) {
  try {
    execFileSync("which", [cmd], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

/**
 * @param {PluginSource} plugin
 * @param {string} srcDir
 * @param {string} staged
 * @param {string} sha
 */
function copyPlugin({ manifest, spec }, srcDir, staged, sha) {
  if (!spec.output.includes(".claude-plugin")) {
    fail("output must include .claude-plugin");
  }
  for (const p of spec.output) {
    const from = join(srcDir, p);
    if (!existsSync(from)) {
      console.log(`vendor: skip ${p} (not present)`);
      continue;
    }
    cpSync(from, join(staged, p), {
      recursive: true,
      filter: (f) => !f.endsWith(".gitkeep"),
    });
  }
  const shipped = readAndVerifyManifests(staged);
  if (shipped.name !== manifest.name || shipped.version !== manifest.version) {
    fail("copied plugin identity or version changed during build");
  }
  writeFileSync(join(staged, ".vendored-from"), `v${manifest.version} ${sha.slice(0, 7)}\n`);
}

/**
 * @param {string} market
 * @param {PluginManifest} manifest
 * @param {boolean} hasCursor
 * @returns {{ claudeCatalog: Catalog, cursorCatalog: Catalog | null }}
 */
function updateCatalogs(market, manifest, hasCursor) {
  const claudePath = join(market, ".claude-plugin", "marketplace.json");
  /** @type {Catalog} */
  const claudeCatalog = JSON.parse(readFileSync(claudePath, "utf8"));
  claudeCatalog.plugins ??= [];
  if (!Array.isArray(claudeCatalog.plugins) || claudeCatalog.plugins.some((e) => typeof e?.name !== "string")) {
    fail("invalid .claude-plugin/marketplace.json plugin list");
  }
  const entry = {
    name: manifest.name,
    source: `./plugins/${manifest.name}`,
    description: manifest.description ?? "",
  };
  const existing = claudeCatalog.plugins.find((p) => p.name === manifest.name);
  if (existing) {
    Object.assign(existing, entry);
    delete existing.version;
  } else {
    claudeCatalog.plugins.push(entry);
  }
  claudeCatalog.plugins.sort((a, b) => a.name.localeCompare(b.name));

  /** @type {Catalog | null} */
  let cursorCatalog = null;
  const cursorPath = join(market, ".cursor-plugin", "marketplace.json");
  if (existsSync(cursorPath)) {
    cursorCatalog = JSON.parse(readFileSync(cursorPath, "utf8"));
    cursorCatalog.plugins ??= [];
    if (hasCursor) {
      const cEntry = {
        name: manifest.name,
        source: `plugins/${manifest.name}`,
        description: manifest.description ?? "",
      };
      const cExisting = cursorCatalog.plugins.find((p) => p.name === manifest.name);
      if (cExisting) {
        Object.assign(cExisting, cEntry);
        delete cExisting.version;
      } else {
        cursorCatalog.plugins.push(cEntry);
      }
      cursorCatalog.plugins.sort((a, b) => a.name.localeCompare(b.name));
    }
  }

  return { claudeCatalog, cursorCatalog };
}

/**
 * Vendor one plugin into the marketplace checkout.
 * @param {string} srcDir
 * @param {string} market
 * @param {string} sha
 * @param {{ skipBuild?: boolean, skipValidate?: boolean, skipAgy?: boolean }} [options]
 */
export function vendorPlugin(srcDir, market, sha, options = {}) {
  const absSrc = resolve(srcDir);
  const absMarket = resolve(market);
  if (!/^[0-9a-f]{7,64}$/i.test(sha)) fail("--sha <source commit> is required");

  const plugin = readSource(absSrc);
  const { manifest, spec, hasCursor } = plugin;
  const { name, version } = manifest;

  const { GITHUB_ACTIONS, NAME, VERSION } = process.env;
  if (GITHUB_ACTIONS === "true" && ((NAME && NAME !== name) || (VERSION && VERSION !== version))) {
    fail("source plugin identity or version differs from the workflow plan");
  }

  if (!options.skipBuild) {
    if (spec.build) run("sh", ["-c", spec.build], absSrc);
    if (spec.test) run("sh", ["-c", spec.test], absSrc);
  }

  const { claudeCatalog, cursorCatalog } = updateCatalogs(absMarket, manifest, hasCursor);
  const temp = mkdtempSync(join(absMarket, ".vendor-"));
  try {
    const staged = join(temp, name);
    copyPlugin(plugin, absSrc, staged, sha);

    if (!options.skipValidate) {
      run("claude", ["plugin", "validate", "--strict", staged], absMarket);
      if (!options.skipAgy && hasBinary("agy") && existsSync(join(staged, ".antigravity-plugin", "plugin.json"))) {
        run("agy", ["plugin", "validate", staged], absMarket);
      }
    }

    const destDir = join(absMarket, "plugins", name);
    mkdirSync(join(absMarket, "plugins"), { recursive: true });
    rmSync(destDir, { recursive: true, force: true });
    renameSync(staged, destDir);

    writeFileSync(
      join(absMarket, ".claude-plugin", "marketplace.json"),
      JSON.stringify(claudeCatalog, null, 2) + "\n",
    );
    if (cursorCatalog) {
      writeFileSync(
        join(absMarket, ".cursor-plugin", "marketplace.json"),
        JSON.stringify(cursorCatalog, null, 2) + "\n",
      );
    }
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
  console.log(`vendor: ${name} ${version} -> plugins/${name}`);
}

/**
 * Verify catalog parity, manifest parity, and .vendored-from markers for every packaged plugin.
 * @param {string} market
 * @returns {VerifyCatalogResult}
 */
export function verifyCatalog(market) {
  const absMarket = resolve(market);
  /** @type {string[]} */
  const errors = [];

  const claudePath = join(absMarket, ".claude-plugin", "marketplace.json");
  const cursorPath = join(absMarket, ".cursor-plugin", "marketplace.json");
  if (!existsSync(claudePath)) {
    return { ok: false, plugins: [], errors: ["missing .claude-plugin/marketplace.json"] };
  }
  /** @type {Catalog} */
  const claudeCatalog = JSON.parse(readFileSync(claudePath, "utf8"));
  /** @type {Catalog | null} */
  const cursorCatalog = existsSync(cursorPath)
    ? JSON.parse(readFileSync(cursorPath, "utf8"))
    : null;

  const pluginsDir = join(absMarket, "plugins");
  const pluginDirs = existsSync(pluginsDir)
    ? readdirSync(pluginsDir)
        .filter((d) => statSync(join(pluginsDir, d)).isDirectory())
        .sort()
    : [];

  const claudeNames = new Set(claudeCatalog.plugins.map((p) => p.name));
  const cursorNames = new Set((cursorCatalog?.plugins ?? []).map((p) => p.name));

  for (const name of pluginDirs) {
    const dir = join(pluginsDir, name);
    try {
      const m = readAndVerifyManifests(dir);
      if (m.name !== name) errors.push(`plugins/${name}: manifest name "${m.name}" does not match folder`);
      const markerPath = join(dir, ".vendored-from");
      if (!existsSync(markerPath)) {
        errors.push(`plugins/${name}: missing .vendored-from marker`);
      } else {
        const raw = readFileSync(markerPath, "utf8").trim();
        if (!raw.startsWith(`v${m.version} `)) {
          errors.push(`plugins/${name}: .vendored-from "${raw}" does not match manifest version ${m.version}`);
        }
      }
      if (!claudeNames.has(name)) {
        errors.push(`plugins/${name}: missing from .claude-plugin/marketplace.json`);
      }
      if (cursorCatalog && existsSync(join(dir, ".cursor-plugin", "plugin.json")) && !cursorNames.has(name)) {
        errors.push(`plugins/${name}: missing from .cursor-plugin/marketplace.json`);
      }
    } catch (err) {
      errors.push(`plugins/${name}: ${err instanceof Error ? err.message : String(err)}`);
    }
  }

  for (const entry of claudeCatalog.plugins) {
    if (!pluginDirs.includes(entry.name)) {
      errors.push(`.claude-plugin/marketplace.json lists missing plugin "${entry.name}"`);
    }
    if (entry.version !== undefined) {
      errors.push(`.claude-plugin/marketplace.json entry "${entry.name}" must omit version`);
    }
  }

  if (cursorCatalog) {
    for (const entry of cursorCatalog.plugins) {
      if (!pluginDirs.includes(entry.name)) {
        errors.push(`.cursor-plugin/marketplace.json lists missing plugin "${entry.name}"`);
      }
    }
  }

  return { ok: errors.length === 0, plugins: pluginDirs, errors };
}

function main() {
  const { positionals: [cmd], values: a } = parseArgs({
    allowPositionals: true,
    options: {
      source: { type: "string" },
      marketplace: { type: "string" },
      sha: { type: "string" },
      "skip-build": { type: "boolean", default: false },
      "skip-validate": { type: "boolean", default: false },
      "skip-agy": { type: "boolean", default: false },
    },
  });

  if (!a.marketplace) fail("--marketplace <dir> is required");
  const market = resolve(a.marketplace);
  if (!existsSync(join(market, ".claude-plugin", "marketplace.json"))) {
    fail(`${market} is not a marketplace checkout`);
  }

  if (cmd === "plan") {
    if (!a.source) fail("--source <plugin dir> is required");
    const result = planPlugin(a.source, market);
    console.log(`name=${result.name}`);
    console.log(`version=${result.version}`);
    console.log(`previous=${result.previous}`);
    console.log(`action=${result.action}`);
    console.log(`type=${result.type}`);
  } else if (cmd === "vendor") {
    if (!a.source) fail("--source <plugin dir> is required");
    if (!a.sha) fail("--sha <source commit> is required");
    vendorPlugin(a.source, market, a.sha, {
      skipBuild: Boolean(a["skip-build"]),
      skipValidate: Boolean(a["skip-validate"]),
      skipAgy: Boolean(a["skip-agy"]),
    });
  } else if (cmd === "verify-catalog") {
    const report = verifyCatalog(market);
    console.log(JSON.stringify({ schema_version: 1, ...report }, null, 2));
    if (!report.ok) process.exit(1);
  } else {
    fail("usage: vendor.mjs plan|vendor|verify-catalog --marketplace <dir> [--source <plugin dir>] [--sha <commit>] [--skip-build] [--skip-validate] [--skip-agy]");
  }
}

const isCli =
  process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;
if (isCli) main();
