import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import worker from "../index.js";

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
const toml = read("wrangler.toml");
const hosts = (re) => [...toml.matchAll(re)].map((m) => m[1]);
const active = hosts(/^pattern = "([^/"]+)/gm);
const disabled = hosts(/^# pattern = "([^/"]+)/gm);
const allowed = [...read("index.js").split("new Set([")[1].split("]);")[0].matchAll(/"([^"]+)"/g)].map((m) => m[1]);

const call = (url, method = "GET") => worker.fetch(new Request(url, { method }));

test("routes and allow-list match and are sorted", () => {
  assert.deepEqual(active, [...active].sort());
  assert.deepEqual(disabled, [...disabled].sort());
  assert.deepEqual(allowed, [...active, ...disabled]);
  assert.equal(new Set(allowed).size, allowed.length);
});

test("every active host serves its own security.txt", async () => {
  for (const host of active) {
    const res = await call(`https://${host}/.well-known/security.txt`);
    assert.equal(res.status, 200);
    assert.match(await res.text(), new RegExp(`^Canonical: https://${host}/`));
  }
});

test("Expires is in the future", async () => {
  const res = await call(`https://${active[0]}/.well-known/security.txt`);
  const expires = (await res.text()).match(/^Expires: (.+)$/m)[1];
  assert.ok(Date.parse(expires) > Date.now());
});

test("HTTP redirects and other methods are rejected", async () => {
  const url = `://${active[0]}/.well-known/security.txt`;
  const redirect = await call(`http${url}`);
  assert.equal(redirect.status, 301);
  assert.equal(redirect.headers.get("location"), `https${url}`);
  assert.equal((await call(`https${url}`, "POST")).status, 405);
});
