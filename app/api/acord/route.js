import { NextResponse } from "next/server";
import { PURPOSES } from "@/lib/consent";
import { saveSubmission } from "@/lib/firebase/serverFirestore";
import { fail, rateLimited, sameOrigin } from "@/lib/forms/submission";

export const dynamic = "force-dynamic";

// Keeps the proof of a cookie consent: what was accepted, for which version of
// the banner, and when. Nothing about the visitor, only a random code that
// their cookie also holds.
export async function POST(request) {
  if (!sameOrigin(request)) return fail("Cerere invalidă.", 403);

  const body = await request.json().catch(() => null);
  const scopuri = PURPOSES.filter((purpose) => body?.scopuri?.includes?.(purpose));
  const versiune = String(body?.versiune || "");
  if (!scopuri.length || !/^[\w-]{1,20}$/.test(versiune)) return fail("Cerere invalidă.");
  if (rateLimited(request, "acord")) return fail("Prea multe cereri.", 429);

  try {
    const cod = await saveSubmission("Acorduri", { scopuri, versiune });
    return NextResponse.json({ ok: true, cod }, { status: 201 });
  } catch (err) {
    console.error("Acord: proof not saved", err);
    return fail("Acordul nu a putut fi înregistrat.", 502);
  }
}
