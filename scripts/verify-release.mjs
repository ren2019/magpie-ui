import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { setTimeout as delay } from "node:timers/promises";
import pkg from "../package.json" with { type: "json" };

const expected = readFileSync(".release/magpie-ui-react-" + pkg.version + ".tgz");
const integrity = "sha512-" + createHash("sha512").update(expected).digest("base64");
const deadline = Date.now() + 20 * 60_000;

async function download(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(20_000) });
  if (!response.ok) throw new Error(url + " returned " + response.status);
  return response;
}

for (;;) {
  try {
    const metadata = await (await download("https://registry.npmjs.org/" + pkg.name + "/latest")).json();
    if (metadata.version !== pkg.version) throw new Error("Registry latest is " + metadata.version);
    assert.equal(metadata.dist.integrity, integrity, "Published integrity differs from the tested package");
    const bytes = await (await download(metadata.dist.tarball)).arrayBuffer();
    assert.ok(expected.equals(Buffer.from(bytes)), "Downloaded archive differs from the tested package");
    console.log("Verified", pkg.name, pkg.version, integrity);
    break;
  } catch (error) {
    if (error instanceof assert.AssertionError || Date.now() >= deadline) throw error;
    console.log(error.message, "Retrying in 30 seconds.");
    await delay(30_000);
  }
}
