import { NextResponse } from "next/server";
import { saveSubmission } from "@/lib/firebase/serverFirestore";
import { receiveSubmission } from "@/lib/forms/inbox";
import { fail, readSubmission, validFields } from "@/lib/forms/submission";
import { CERERE_FIELDS } from "@/lib/forms/rules";
import { portalRecipient } from "@/lib/mail/portalMail";

export const dynamic = "force-dynamic";
// The response waits for the notification email.
export const maxDuration = 60;

// Registration requests from /inscrie-firma.
export async function POST(request) {
  const { response, body } = await readSubmission(request);
  if (response) return response;

  const { values, error } = validFields(body, CERERE_FIELDS);
  if (error) return fail(error);

  try {
    await receiveSubmission({
      type: "registrationRequest",
      fields: {
        companyName: values.numeFirma,
        name: values.nume,
        phone: values.telefon,
        email: values.email,
        countyName: values.judet,
        cityName: values.localitate,
        description: values.descriereFirma,
      },
      mail: {
        to: portalRecipient(),
        replyTo: values.email,
        subject: "Cerere nouă de înscriere pe Firme Amenajări Grădini",
        lines: [
          `Nume firmă: ${values.numeFirma}`,
          `Nume: ${values.nume}`,
          `Email: ${values.email}`,
          `Telefon: ${values.telefon}`,
          `Județ: ${values.judet}`,
          `Localitate: ${values.localitate}`,
          `Descriere: ${values.descriereFirma}`,
        ],
      },
      saveToFirestore: () => saveSubmission("Cereri", values),
    });
  } catch (err) {
    console.error("Cereri: save failed", err);
    return fail("Cererea nu a putut fi trimisă. Te rugăm să încerci din nou.", 502);
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
