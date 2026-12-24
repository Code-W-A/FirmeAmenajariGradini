import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { POST as postCerere } from "../app/api/cereri/route.js";
import { POST as postMesaj } from "../app/api/mesaje/route.js";
import { inboxDocumentOptions } from "../sanity/inbox.js";
import {
  contactMessage,
  registrationRequest,
} from "../sanity/schemas/submissions.js";
import { outside, resetOutside } from "./outside.mjs";

const MAIL_SETTINGS = {
  SMTP_HOST: "mail.example.ro",
  SMTP_USER: "portal@example.ro",
  SMTP_PASSWORD: "parola",
  PORTAL_MAIL_RECIPIENT: "contact@example.ro",
};

const MESAJ = {
  name: "Ion Popescu",
  phone: "0722 123 456",
  email: "ion@example.com",
  message: "Aș dori o ofertă pentru o grădină de 200 mp.",
};

const CERERE = {
  judet: "Cluj",
  localitate: "Cluj-Napoca",
  nume: "Ana Pop",
  numeFirma: "Grădini Verzi SRL",
  telefon: "+40 722 123 456",
  email: "ana@example.com",
  descriereFirma: "Amenajări și întreținere de grădini.",
};

const FIRMA = {
  siteName: "Peisaj Pro",
  slug: "peisaj-pro",
  emailUnu: "office@peisajpro.example",
};

let visitors = 0;

// Sends a form as the site does. Each call is another visitor (rate limit).
async function submit(post, body) {
  const response = await post(
    new Request("https://site.example/api", {
      method: "POST",
      headers: {
        host: "site.example",
        origin: "https://site.example",
        "x-forwarded-for": `10.0.0.${++visitors}`,
      },
      body: JSON.stringify({ website: "", elapsedMs: 9000, ...body }),
    })
  );
  return { status: response.status, ...(await response.json()) };
}

function storedDocument() {
  assert.equal(outside.sanity.size, 1);
  return [...outside.sanity.values()][0];
}

// The Studio can show the document: it has a field for each value stored, and
// an option for each value picked from a list.
function assertMatchesSchema(doc, schema) {
  assert.equal(doc._type, schema.name);
  for (const [name, value] of Object.entries(doc)) {
    if (name.startsWith("_")) continue;
    const field = schema.fields.find((item) => item.name === name);
    assert.ok(field, `${schema.name} has no field "${name}"`);
    const list = field.options?.list?.map((item) => item.value);
    if (list) assert.ok(list.includes(value), `${name}: "${value}" is not an option`);
  }
}

beforeEach((t) => {
  resetOutside();
  outside.companies[FIRMA.slug] = FIRMA;
  Object.assign(process.env, MAIL_SETTINGS);
  t.mock?.method(console, "error", () => {});
  t.mock?.method(console, "warn", () => {});
});

test("a message for a company is stored in Sanity and emailed to the company", async () => {
  const result = await submit(postMesaj, { ...MESAJ, firmaSlug: FIRMA.slug });
  assert.deepEqual(result, { status: 201, ok: true });

  const doc = storedDocument();
  assertMatchesSchema(doc, contactMessage);
  const { _id, _type, receivedAt, ...stored } = doc;
  assert.ok(Math.abs(Date.now() - new Date(receivedAt)) < 5000);
  assert.deepEqual(stored, {
    ...MESAJ,
    companyName: FIRMA.siteName,
    companySlug: FIRMA.slug,
    status: "new",
    emailStatus: "sent",
    emailTo: FIRMA.emailUnu,
  });

  const [{ options, ...email }, ...others] = outside.emails;
  assert.equal(others.length, 0);
  assert.equal(email.from, MAIL_SETTINGS.SMTP_USER);
  assert.equal(email.to, FIRMA.emailUnu);
  assert.equal(email.replyTo, MESAJ.email);
  for (const value of Object.values(MESAJ)) assert.ok(email.text.includes(value));
  assert.ok(options.secure);

  assert.deepEqual(outside.firestore, []);
});

test("a message from the contact page is emailed to the portal", async () => {
  await submit(postMesaj, { ...MESAJ, firmaSlug: "" });
  const doc = storedDocument();
  assertMatchesSchema(doc, contactMessage);
  assert.equal(doc.companyName, undefined);
  assert.equal(doc.emailStatus, "sent");
  assert.equal(outside.emails[0].to, MAIL_SETTINGS.PORTAL_MAIL_RECIPIENT);
});

test("a registration request is stored in Sanity and emailed to the portal", async () => {
  const result = await submit(postCerere, CERERE);
  assert.deepEqual(result, { status: 201, ok: true });

  const doc = storedDocument();
  assertMatchesSchema(doc, registrationRequest);
  assert.equal(doc.companyName, CERERE.numeFirma);
  assert.equal(doc.name, CERERE.nume);
  assert.equal(doc.phone, CERERE.telefon);
  assert.equal(doc.email, CERERE.email);
  assert.equal(doc.countyName, CERERE.judet);
  assert.equal(doc.cityName, CERERE.localitate);
  assert.equal(doc.description, CERERE.descriereFirma);
  assert.equal(doc.emailStatus, "sent");

  const [email] = outside.emails;
  assert.equal(email.to, MAIL_SETTINGS.PORTAL_MAIL_RECIPIENT);
  assert.equal(email.replyTo, CERERE.email);
  for (const value of Object.values(CERERE)) assert.ok(email.text.includes(value));
  assert.deepEqual(outside.firestore, []);
});

// The dataset is public: only a dot in the _id keeps a document private.
test("submissions get an _id that is not readable without a token", async () => {
  await submit(postMesaj, MESAJ);
  await submit(postCerere, CERERE);
  assert.equal(outside.sanity.size, 2);
  for (const id of outside.sanity.keys()) assert.match(id, /^[A-Za-z]+\.[0-9a-f-]{36}$/);
});

test("the browser cannot choose the recipient or the stored fields", async () => {
  await submit(postMesaj, {
    ...MESAJ,
    firmaSlug: FIRMA.slug,
    to: "attacker@example.com",
    emailTo: "attacker@example.com",
    emailFirma: "attacker@example.com",
    _id: "public",
    status: "resolved",
  });
  const doc = storedDocument();
  assert.notEqual(doc._id, "public");
  assert.equal(doc.status, "new");
  assert.equal(doc.emailTo, FIRMA.emailUnu);
  assert.equal(outside.emails[0].to, FIRMA.emailUnu);
});

test("a visitor address that reads as several is not used for replies", async () => {
  await submit(postMesaj, { ...MESAJ, email: "a,b@example.com" });
  assert.equal(outside.emails[0].replyTo, undefined);
});

test("a company without an email address: stored, and marked as not sent", async () => {
  outside.companies[FIRMA.slug] = { ...FIRMA, emailUnu: null };
  const result = await submit(postMesaj, { ...MESAJ, firmaSlug: FIRMA.slug });
  assert.equal(result.status, 201);
  assert.equal(storedDocument().emailStatus, "noAddress");
  assert.deepEqual(outside.emails, []);
});

test("the email fails: the visitor is confirmed and the Studio shows it", async () => {
  outside.smtpDown = true;
  const result = await submit(postMesaj, MESAJ);
  assert.deepEqual(result, { status: 201, ok: true });
  assert.equal(storedDocument().emailStatus, "failed");
  assert.deepEqual(outside.firestore, []);
});

for (const name of Object.keys(MAIL_SETTINGS)) {
  test(`without ${name}: stored in Sanity, marked as not emailed`, async () => {
    delete process.env[name];
    const results = [
      await submit(postMesaj, { ...MESAJ, firmaSlug: FIRMA.slug }),
      await submit(postCerere, CERERE),
    ];
    assert.deepEqual(results, Array(2).fill({ status: 201, ok: true }));

    const [mesaj, cerere, ...others] = outside.sanity.values();
    assert.equal(others.length, 0);
    assertMatchesSchema(mesaj, contactMessage);
    assertMatchesSchema(cerere, registrationRequest);
    assert.partialDeepStrictEqual(mesaj, { ...MESAJ, status: "new" });
    assert.deepEqual([mesaj.emailStatus, cerere.emailStatus], ["notSet", "notSet"]);
    // The Studio still shows which company the message has to reach.
    assert.equal(mesaj.emailTo, FIRMA.emailUnu);

    assert.deepEqual(outside.emails, []);
    assert.deepEqual(outside.firestore, []);
  });
}

test("no email settings and Sanity refuses: saved in Firestore", async () => {
  for (const name of Object.keys(MAIL_SETTINGS)) delete process.env[name];
  outside.sanityDown = true;
  const mesaj = await submit(postMesaj, { ...MESAJ, firmaSlug: FIRMA.slug });
  const cerere = await submit(postCerere, CERERE);
  assert.deepEqual([mesaj.status, cerere.status], [201, 201]);
  assertOnlyInFirestore();
  assert.deepEqual(outside.emails, []);
});

test("Sanity refuses the documents: saved in Firestore, still emailed", async () => {
  outside.sanityDown = true;
  const mesaj = await submit(postMesaj, { ...MESAJ, firmaSlug: FIRMA.slug });
  const cerere = await submit(postCerere, CERERE);
  assert.deepEqual([mesaj.status, cerere.status], [201, 201]);
  assertOnlyInFirestore();
  assert.deepEqual(
    outside.emails.map(({ to }) => to),
    [FIRMA.emailUnu, MAIL_SETTINGS.PORTAL_MAIL_RECIPIENT]
  );
});

function assertOnlyInFirestore() {
  assert.equal(outside.sanity.size, 0);
  const [mesaj, cerere] = outside.firestore;
  assert.equal(outside.firestore.length, 2);
  assert.equal(mesaj.collection, "Mesaje");
  assert.partialDeepStrictEqual(mesaj.data, {
    ...MESAJ,
    emailFirma: FIRMA.emailUnu,
    firmaSlug: FIRMA.slug,
    firmaNume: FIRMA.siteName,
  });
  assert.equal(cerere.collection, "Cereri");
  assert.partialDeepStrictEqual(cerere.data, CERERE);
}

test("nothing can store the submission: the visitor sees an error", async () => {
  outside.sanityDown = true;
  outside.firestoreDown = true;
  for (const result of [
    await submit(postMesaj, MESAJ),
    await submit(postCerere, CERERE),
  ]) {
    assert.equal(result.status, 502);
    assert.equal(result.ok, false);
    assert.ok(result.error);
  }
  assert.deepEqual(outside.emails, []);
});

test("spam and invalid forms are neither stored nor emailed", async () => {
  assert.equal((await submit(postMesaj, { ...MESAJ, website: "x" })).status, 201);
  assert.equal((await submit(postMesaj, { ...MESAJ, elapsedMs: 100 })).status, 201);
  assert.equal((await submit(postMesaj, { ...MESAJ, email: "ion" })).status, 400);
  assert.equal((await submit(postCerere, { ...CERERE, judet: "" })).status, 400);
  assert.equal(outside.sanity.size, 0);
  assert.deepEqual(outside.emails, []);
  assert.deepEqual(outside.firestore, []);
});

// Both would create a document with a public _id.
test("the Studio neither creates nor duplicates submissions", () => {
  const { newDocumentOptions, actions } = inboxDocumentOptions;
  const templates = ["company", "contactMessage", "registrationRequest"].map(
    (templateId) => ({ templateId })
  );
  assert.deepEqual(newDocumentOptions(templates), [{ templateId: "company" }]);

  const all = ["publish", "duplicate", "delete"].map((action) => ({ action }));
  const actionsOf = (schemaType) =>
    actions(all, { schemaType }).map(({ action }) => action);
  assert.deepEqual(actionsOf("company"), ["publish", "duplicate", "delete"]);
  assert.deepEqual(actionsOf("contactMessage"), ["publish", "delete"]);
  assert.deepEqual(actionsOf("registrationRequest"), ["publish", "delete"]);
});
