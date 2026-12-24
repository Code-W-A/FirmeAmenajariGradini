import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { POST } from "../app/api/acord/route.js";
import { allowAnalytics } from "../components/Cookies/consent.js";
import { outside, resetOutside } from "./outside.mjs";

const ACORD = { scopuri: ["harti", "statistici"], versiune: "2026-12" };

const send = (body, { origin = "https://site.example", ip = "10.1.0.1" } = {}) =>
  POST(
    new Request("https://site.example/api/acord", {
      method: "POST",
      headers: { host: "site.example", origin, "x-forwarded-for": ip },
      body: JSON.stringify(body),
    })
  );

beforeEach((t) => {
  resetOutside();
  t.mock?.method(console, "error", () => {});
});

test("the proof says what was accepted and when, and nothing about the visitor", async () => {
  const response = await send({ ...ACORD, nume: "Ion" });
  assert.equal(response.status, 201);
  assert.equal((await response.json()).cod, "firestore-id");

  const [{ collection, data }] = outside.firestore;
  assert.equal(collection, "Acorduri");
  assert.deepEqual(data.scopuri, ["statistici", "harti"]);
  assert.equal(data.versiune, "2026-12");
  assert.ok(Math.abs(Date.now() - data.id) < 5000);
  assert.deepEqual(Object.keys(data).sort(), [
    "documentId",
    "firstUploadDate",
    "firstUploadTime",
    "id",
    "scopuri",
    "versiune",
  ]);
});

test("a refusal, an unknown purpose or another site stores nothing", async () => {
  assert.equal((await send({ ...ACORD, scopuri: [] })).status, 400);
  assert.equal((await send({ ...ACORD, scopuri: ["reclame"] })).status, 400);
  assert.equal((await send({ ...ACORD, versiune: "<b>" })).status, 400);
  assert.equal((await send(ACORD, { origin: "https://alt.example" })).status, 403);
  assert.equal(outside.firestore.length, 0);
});

test("the visitor learns when the proof could not be stored", async () => {
  outside.firestoreDown = true;
  const response = await send(ACORD, { ip: "10.1.0.2" });
  assert.equal(response.status, 502);
  assert.equal((await response.json()).cod, undefined);
});

test("a refusal switches Analytics off and deletes its cookies on every domain", () => {
  const written = [];
  globalThis.window = { location: { hostname: "www.site.example" } };
  globalThis.document = {
    get cookie() {
      return "_ga=1; acord_cookies=nimic~2026-12; _ga_ABC=2";
    },
    set cookie(value) {
      written.push(value);
    },
  };

  allowAnalytics("G-1", false);
  assert.equal(window["ga-disable-G-1"], true);
  for (const name of ["_ga", "_ga_ABC"]) {
    for (const domain of ["", "; Domain=www.site.example", "; Domain=site.example"]) {
      assert.ok(written.includes(`${name}=; Path=/; Max-Age=0${domain}`), name + domain);
    }
  }
  assert.ok(!written.some((cookie) => cookie.startsWith("acord_cookies")));

  written.length = 0;
  allowAnalytics("G-1", true);
  assert.equal(window["ga-disable-G-1"], false);
  assert.deepEqual(written, []);
  delete globalThis.window;
  delete globalThis.document;
});
