import { randomUUID } from "node:crypto";
import { missingMailSettings, sendMail } from "@/lib/mail/portalMail";
import { sanityClient } from "@/lib/sanity/client";
import { hasSanityConfig, sanityWriteToken } from "@/lib/sanity/env";

// Receives the submissions of the public forms: stores them in Sanity, where
// the Studio lists them (sanity/inbox.js), and sends the notification email
// once the SMTP settings exist.

// A single plain address, nothing a mail server could read as several.
const MAIL_ADDRESS = /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/;

const writeClient = sanityClient.withConfig({
  token: sanityWriteToken,
  useCdn: false,
  timeout: 10000,
});

async function notify(type, { to, replyTo, subject, lines }) {
  if (!MAIL_ADDRESS.test(to || "")) return "noAddress";
  try {
    await sendMail({
      to,
      replyTo: MAIL_ADDRESS.test(replyTo) ? replyTo : undefined,
      subject,
      lines,
    });
    return "sent";
  } catch (err) {
    console.error(`${type}: email not sent:`, err.message);
    return "failed";
  }
}

// Resolves to the _id of the stored document, or to null when Sanity could not
// store it.
async function saveToSanity(type, fields, delivery) {
  if (!hasSanityConfig || !sanityWriteToken) {
    console.error(`${type}: SANITY_API_WRITE_TOKEN is not set, using Firestore`);
    return null;
  }

  // The dataset is public: without a token, anyone can read the documents
  // whose _id has no dot. These hold personal data, so their _id must have one:
  // https://www.sanity.io/docs/content-lake/ids
  const _id = `${type}.${randomUUID()}`;
  try {
    await writeClient.create({
      _id,
      _type: type,
      ...fields,
      status: "new",
      receivedAt: new Date().toISOString(),
      ...delivery,
    });
    return _id;
  } catch (err) {
    console.error(`${type}: not saved in Sanity, trying Firestore:`, err.message);
    return null;
  }
}

// `type` and `fields` follow sanity/schemas/submissions.js. Resolves once the
// submission is stored, whatever happens to the email: the Studio shows that.
// Firestore only gets what Sanity could not store.
export async function receiveSubmission({ type, fields, mail, saveToFirestore }) {
  const missing = missingMailSettings();
  const id = await saveToSanity(type, fields, {
    emailStatus: missing.length ? "notSet" : "pending",
    emailTo: mail.to || undefined,
  });
  if (!id) await saveToFirestore();

  if (missing.length) {
    console.warn(`${type}: no notification email, not set: ${missing.join(", ")}`);
    return;
  }

  const emailStatus = await notify(type, mail);
  if (!id) return;
  try {
    await writeClient.patch(id).set({ emailStatus }).commit();
  } catch (err) {
    console.error(`${type}: email status "${emailStatus}" not saved:`, err.message);
  }
}
