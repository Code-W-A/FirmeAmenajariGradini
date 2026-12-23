import nodemailer from "nodemailer";

// Outgoing email of the portal, through the SMTP account in the SMTP_* settings.

const REQUIRED = [
  "SMTP_HOST",
  "SMTP_USER",
  "SMTP_PASSWORD",
  "PORTAL_MAIL_RECIPIENT",
];

const setting = (name) => (process.env[name] || "").trim();

export const missingMailSettings = () => REQUIRED.filter((name) => !setting(name));

// Where messages and requests addressed to the portal itself go.
export const portalRecipient = () => setting("PORTAL_MAIL_RECIPIENT");

export async function sendMail({ to, replyTo, subject, lines }) {
  const port = Number(setting("SMTP_PORT")) || 465;
  const transporter = nodemailer.createTransport({
    host: setting("SMTP_HOST"),
    port,
    secure: port === 465,
    // On the other ports, never send the password before TLS is on.
    requireTLS: true,
    auth: { user: setting("SMTP_USER"), pass: setting("SMTP_PASSWORD") },
    // The visitor waits for this: give up long before the defaults (minutes).
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 8000,
  });
  await transporter.sendMail({
    from: setting("SMTP_USER"),
    to,
    replyTo,
    subject,
    text: lines.join("\n"),
  });
}
