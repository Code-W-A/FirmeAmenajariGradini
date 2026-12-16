const {defineSecret} = require("firebase-functions/params");
const {onDocumentCreated} = require("firebase-functions/v2/firestore");
const nodemailer = require("nodemailer");

// Secret Manager JSON fields: host, user, password, portalRecipient,
// sanityProjectId, sanityDataset and sanityReadToken.
const mailConfig = defineSecret("PORTAL_MAIL_CONFIG");
const emailPattern = /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/;

/**
 * Reads the published company's public contact address from Sanity.
 * @param {string} slug
 * @param {object} config
 * @return {Promise<string>}
 */
async function companyEmail(slug, config) {
  const url = new URL(
      "https://" + config.sanityProjectId + ".api.sanity.io/" +
      "v2025-02-19/data/query/" + encodeURIComponent(config.sanityDataset),
  );
  url.searchParams.set("perspective", "published");
  url.searchParams.set(
      "query",
      `*[_type == "company" && published == true &&
      slug.current == $slug][0].emailPrimary`,
  );
  url.searchParams.set("$slug", JSON.stringify(slug));
  const result = await fetch(url, {
    headers: {Authorization: "Bearer " + config.sanityReadToken},
    signal: AbortSignal.timeout(10000),
  });
  if (!result.ok) throw new Error("Sanity request failed: " + result.status);
  const {result: email} = await result.json();
  return typeof email === "string" ? email.trim() : "";
}

exports.sendEmailNotification = onDocumentCreated(
    {document: "Mesaje/{messageId}", secrets: [mailConfig]},
    async (event) => {
      if (!event.data) return;
      const data = event.data.data();
      const config = JSON.parse(mailConfig.value());
      const slug = typeof data.firmaSlug === "string" ? data.firmaSlug : "";
      if (slug && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return;

      // A Firestore document must never specify an arbitrary SMTP recipient.
      const recipient = slug ?
        await companyEmail(slug, config) : config.portalRecipient;
      if (!emailPattern.test(recipient || "")) {
        console.warn("No valid contact address for message", event.id);
        return;
      }

      const transporter = nodemailer.createTransport({
        host: config.host,
        port: 465,
        secure: true,
        auth: {user: config.user, pass: config.password},
      });
      const lines = [
        "Nume: " + data.name,
        "Email: " + data.email,
        "Telefon: " + data.phone,
        "Mesaj: " + data.message,
      ];
      await transporter.sendMail({
        from: config.user,
        to: recipient,
        subject: "Mesaj nou de pe Firme Amenajări Grădini",
        text: lines.join("\n"),
      });
    },
);
