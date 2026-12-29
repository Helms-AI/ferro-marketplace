import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync, rmSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import {
  planPlugin,
  vendorPlugin,
  verifyCatalog,
} from "../scripts/vendor.mjs";

function makeTempMarketplace() {
  const dir = mkdtempSync(join(tmpdir(), "ferro-mp-"));
  mkdirSync(join(dir, ".claude-plugin"), { recursive: true });
  mkdirSync(join(dir, ".cursor-plugin"), { recursive: true });
  mkdirSync(join(dir, "plugins"), { recursive: true });
  writeFileSync(
    join(dir, ".claude-plugin", "marketplace.json"),
    JSON.stringify(
      {
        name: "ferro",
        owner: { name: "Helms AI" },
        metadata: { description: "Ferro marketplace", version: "0.1.0" },
        plugins: [],
      },
      null,
      2,
    ) + "\n",
  );
  writeFileSync(
    join(dir, ".cursor-plugin", "marketplace.json"),
    JSON.stringify(
      {
        name: "ferro",
        owner: { name: "Helms AI" },
        metadata: { description: "Ferro marketplace for Cursor" },
        plugins: [],
      },
      null,
      2,
    ) + "\n",
  );
  return dir;
}

function makeTempPlugin({
  name = "ferro-demo",
  version = "0.2.0",
  cursorVersion = version,
  codexVersion = version,
  agyVersion = version,
  universalVersion = version,
  output = [
    ".claude-plugin",
    ".codex-plugin",
    ".antigravity-plugin",
    ".cursor-plugin",
    "plugin.json",
    "skills",
    "README.md",
  ],
} = {}) {
  const dir = mkdtempSync(join(tmpdir(), "ferro-src-"));
  mkdirSync(join(dir, ".claude-plugin"), { recursive: true });
  mkdirSync(join(dir, ".codex-plugin"), { recursive: true });
  mkdirSync(join(dir, ".antigravity-plugin"), { recursive: true });
  mkdirSync(join(dir, ".cursor-plugin"), { recursive: true });
  mkdirSync(join(dir, "skills", name), { recursive: true });

  writeFileSync(
    join(dir, ".claude-plugin", "plugin.json"),
    JSON.stringify({ name, version, description: "Demo Ferro plugin" }, null, 2),
  );
  writeFileSync(
    join(dir, ".codex-plugin", "plugin.json"),
    JSON.stringify({ name, version: codexVersion, description: "Demo Ferro plugin" }, null, 2),
  );
  writeFileSync(
    join(dir, ".antigravity-plugin", "plugin.json"),
    JSON.stringify({ name, version: agyVersion, description: "Demo Ferro plugin" }, null, 2),
  );
  writeFileSync(
    join(dir, ".cursor-plugin", "plugin.json"),
    JSON.stringify({ name, version: cursorVersion, description: "Demo Ferro plugin" }, null, 2),
  );
  writeFileSync(
    join(dir, "plugin.json"),
    JSON.stringify({ name, version: universalVersion, description: "Demo Ferro plugin" }, null, 2),
  );
  writeFileSync(join(dir, "skills", name, "SKILL.md"), `---\nname: ${name}\ndescription: Demo\n---\n`);
  writeFileSync(join(dir, "README.md"), `# ${name}\n`);
  writeFileSync(join(dir, "vendor.json"), JSON.stringify({ output }, null, 2));
  return dir;
}

test("plan returns vendor for new plugin and skip when version already vendored", () => {
  const mp = makeTempMarketplace();
  const src = makeTempPlugin({ name: "ferro-demo", version: "0.2.0" });
  try {
    const p1 = planPlugin(src, mp);
    assert.equal(p1.action, "vendor");
    assert.equal(p1.type, "feat");
    assert.equal(p1.name, "ferro-demo");
    assert.equal(p1.version, "0.2.0");

    vendorPlugin(src, mp, "abcdef1234567", { skipBuild: true, skipValidate: true });

    const p2 = planPlugin(src, mp);
    assert.equal(p2.action, "skip");
    assert.equal(p2.previous, "0.2.0");

    // Patch bump yields type=fix
    writeFileSync(
      join(src, ".claude-plugin", "plugin.json"),
      JSON.stringify({ name: "ferro-demo", version: "0.2.1", description: "Demo" }),
    );
    writeFileSync(
      join(src, ".codex-plugin", "plugin.json"),
      JSON.stringify({ name: "ferro-demo", version: "0.2.1", description: "Demo" }),
    );
    writeFileSync(
      join(src, ".antigravity-plugin", "plugin.json"),
      JSON.stringify({ name: "ferro-demo", version: "0.2.1", description: "Demo" }),
    );
    writeFileSync(
      join(src, ".cursor-plugin", "plugin.json"),
      JSON.stringify({ name: "ferro-demo", version: "0.2.1", description: "Demo" }),
    );
    writeFileSync(
      join(src, "plugin.json"),
      JSON.stringify({ name: "ferro-demo", version: "0.2.1", description: "Demo" }),
    );
    const p3 = planPlugin(src, mp);
    assert.equal(p3.action, "vendor");
    assert.equal(p3.type, "fix");
  } finally {
    rmSync(mp, { recursive: true, force: true });
    rmSync(src, { recursive: true, force: true });
  }
});

test("vendor updates both Claude and Cursor catalogs and writes .vendored-from", () => {
  const mp = makeTempMarketplace();
  const src = makeTempPlugin({ name: "ferro-demo", version: "1.2.3" });
  try {
    vendorPlugin(src, mp, "1234567890abcdef", { skipBuild: true, skipValidate: true });

    const claudeMp = JSON.parse(readFileSync(join(mp, ".claude-plugin", "marketplace.json"), "utf8"));
    const cursorMp = JSON.parse(readFileSync(join(mp, ".cursor-plugin", "marketplace.json"), "utf8"));
    assert.equal(claudeMp.plugins.length, 1);
    assert.equal(claudeMp.plugins[0].name, "ferro-demo");
    assert.equal(claudeMp.plugins[0].source, "./plugins/ferro-demo");
    assert.equal(claudeMp.plugins[0].version, undefined);
    assert.equal(claudeMp.metadata.version, "0.1.0");

    assert.equal(cursorMp.plugins.length, 1);
    assert.equal(cursorMp.plugins[0].name, "ferro-demo");
    assert.equal(cursorMp.plugins[0].source, "plugins/ferro-demo");

    const marker = readFileSync(join(mp, "plugins", "ferro-demo", ".vendored-from"), "utf8").trim();
    assert.equal(marker, "v1.2.3 1234567");
    assert.ok(existsSync(join(mp, "plugins", "ferro-demo", "skills", "ferro-demo", "SKILL.md")));

    const report = verifyCatalog(mp);
    assert.equal(report.ok, true);
    assert.deepEqual(report.errors, []);
  } finally {
    rmSync(mp, { recursive: true, force: true });
    rmSync(src, { recursive: true, force: true });
  }
});

test("vendor rejects mismatched manifest versions across harnesses", () => {
  const mp = makeTempMarketplace();
  const src = makeTempPlugin({ name: "ferro-demo", version: "0.2.0", cursorVersion: "0.2.1" });
  try {
    assert.throws(
      () => vendorPlugin(src, mp, "1234567", { skipBuild: true, skipValidate: true }),
      /mismatch/i,
    );
  } finally {
    rmSync(mp, { recursive: true, force: true });
    rmSync(src, { recursive: true, force: true });
  }
});

test("vendor rejects bin/ output paths", () => {
  const mp = makeTempMarketplace();
  const src = makeTempPlugin({
    name: "ferro-demo",
    version: "0.2.0",
    output: [".claude-plugin", "bin/demo"],
  });
  try {
    assert.throws(
      () => vendorPlugin(src, mp, "1234567", { skipBuild: true, skipValidate: true }),
      /bin\//,
    );
  } finally {
    rmSync(mp, { recursive: true, force: true });
    rmSync(src, { recursive: true, force: true });
  }
});

test("verifyCatalog catches missing .vendored-from and catalog drift", () => {
  const mp = makeTempMarketplace();
  const src = makeTempPlugin({ name: "ferro-demo", version: "0.2.0" });
  try {
    vendorPlugin(src, mp, "abcdef1", { skipBuild: true, skipValidate: true });
    rmSync(join(mp, "plugins", "ferro-demo", ".vendored-from"));
    const report = verifyCatalog(mp);
    assert.equal(report.ok, false);
    assert.ok(report.errors.some((e) => e.includes(".vendored-from")));
  } finally {
    rmSync(mp, { recursive: true, force: true });
    rmSync(src, { recursive: true, force: true });
  }
});
