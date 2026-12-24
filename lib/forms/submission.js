import { NextResponse } from "next/server";

// Checks shared by the public endpoints (/api/mesaje, /api/cereri, /api/acord).

const MIN_FILL_MS = 3000;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
// Per server instance: a best-effort brake on repeated sends, not a quota.
const recentByIp = new Map();

export function fail(error, status = 400) {
  return NextResponse.json({ ok: false, error }, { status });
}

export function sameOrigin(request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

// Each scope has its own count: accepting cookies uses up no form sends.
export function rateLimited(request, scope = "formular") {
  const ip =
    (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  const sender = `${scope} ${ip}`;
  const now = Date.now();
  const recent = (recentByIp.get(sender) || []).filter((at) => now - at < RATE_WINDOW_MS);
  const limited = recent.length >= RATE_MAX;
  if (!limited) recent.push(now);
  recentByIp.set(sender, recent);
  if (recentByIp.size > 5000) {
    for (const [key, list] of recentByIp) {
      if (!list.some((at) => now - at < RATE_WINDOW_MS)) recentByIp.delete(key);
    }
  }
  return limited;
}

// Returns { response } to send as it is, or { body }, the parsed submission.
// A filled hidden field (`website`) or a form sent faster than a person can
// fill it gets a success response, and nothing is stored.
export async function readSubmission(request) {
  if (!sameOrigin(request)) return { response: fail("Cerere invalidă.", 403) };

  let body;
  try {
    body = await request.json();
  } catch {
    return { response: fail("Cerere invalidă.") };
  }
  if (!body || typeof body !== "object") return { response: fail("Cerere invalidă.") };

  const elapsed = Number(body.elapsedMs);
  if (String(body.website || "").trim() || !(Number.isFinite(elapsed) && elapsed >= MIN_FILL_MS)) {
    return { response: NextResponse.json({ ok: true }, { status: 201 }) };
  }

  if (rateLimited(request)) {
    return {
      response: fail("Ai trimis prea multe mesaje. Încearcă din nou peste câteva minute.", 429),
    };
  }
  return { body };
}

// fields: { name: { label, min, max, check? } }, from lib/forms/rules.js.
// Returns { values } with the trimmed values, or { error } with a message for
// the first invalid field.
export function validFields(body, fields) {
  const values = {};
  for (const [name, rule] of Object.entries(fields)) {
    const value = String(body?.[name] ?? "").trim();
    if (!value) return { error: `Completează câmpul „${rule.label}”.` };
    // The length cap comes before the format check, so no pattern runs on
    // an oversized value.
    if (value.length > rule.max) {
      return { error: `Câmpul „${rule.label}” poate avea cel mult ${rule.max} caractere.` };
    }
    if (rule.check && !rule.check(value)) {
      return { error: `Câmpul „${rule.label}” nu este valid.` };
    }
    if (value.length < rule.min) {
      return { error: `Câmpul „${rule.label}” trebuie să aibă cel puțin ${rule.min} caractere.` };
    }
    values[name] = value;
  }
  return { values };
}
