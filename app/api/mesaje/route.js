import { NextResponse } from "next/server";
import { getCompanyBySlug } from "@/lib/sanity/queries";
import { saveSubmission } from "@/lib/firebase/serverFirestore";
import { fail, readSubmission, validFields } from "@/lib/forms/submission";
import { MESAJ_FIELDS } from "@/lib/forms/rules";
import { isValidSlug } from "@/utils/slugify";

export const dynamic = "force-dynamic";

// Contact form of a company page (firmaSlug) and of /contact (no company).
export async function POST(request) {
  const { response, body } = await readSubmission(request);
  if (response) return response;

  const { values, error } = validFields(body, MESAJ_FIELDS);
  if (error) return fail(error);

  // The recipient comes from the company record, never from the browser: a
  // Cloud Function emails the address stored in `emailFirma`.
  let firma = null;
  if (isValidSlug(body.firmaSlug)) {
    try {
      firma = await getCompanyBySlug(body.firmaSlug);
    } catch (err) {
      console.error("Mesaje: company lookup failed", err);
    }
  }

  try {
    await saveSubmission("Mesaje", {
      ...values,
      emailFirma: firma?.emailUnu || "",
      firmaSlug: firma?.slug || "",
      firmaNume: firma?.siteName || "",
    });
  } catch (err) {
    console.error("Mesaje: save failed", err);
    return fail("Mesajul nu a putut fi trimis. Te rugăm să încerci din nou.", 502);
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
