import assert from "node:assert/strict";

const pkgName = "@x12i/ui-toolkit";

async function main() {
  const mod = await import(pkgName);
  assert.ok(mod, "package module should load");
  const keys = Object.keys(mod);
  assert.ok(keys.length > 0, "package should export at least one binding");
  console.log(JSON.stringify({ package: pkgName, exports: keys.slice(0, 20) }, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
