import { NextResponse } from "next/server";
import { saveSubmission } from "@/lib/firebase/serverFirestore";
import { fail, readSubmission, validFields } from "@/lib/forms/submission";
import { CERERE_FIELDS } from "@/lib/forms/rules";

export const dynamic = "force-dynamic";

// Registration requests from /inscrie-firma.
export async function POST(request) {
  const { response, body } = await readSubmission(request);
  if (response) return response;

  const { values, error } = validFields(body, CERERE_FIELDS);
  if (error) return fail(error);

  try {
    await saveSubmission("Cereri", values);
  } catch (err) {
    console.error("Cereri: save failed", err);
    return fail("Cererea nu a putut fi trimisă. Te rugăm să încerci din nou.", 502);
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
