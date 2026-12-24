import { defineField, defineType } from "sanity";

// What visitors send through the public forms. lib/forms/inbox.js creates
// these documents; in the Studio only the status can be changed.

export const SUBMISSION_STATUSES = [
  { value: "new", title: "Nou", listTitle: "Noi" },
  { value: "read", title: "Citit", listTitle: "Citite" },
  { value: "resolved", title: "Rezolvat", listTitle: "Rezolvate" },
];

// `note` is shown in the document lists when the email may not have arrived.
export const EMAIL_STATUSES = [
  { value: "pending", title: "Neconfirmat", note: "email neconfirmat" },
  { value: "sent", title: "Trimis" },
  { value: "failed", title: "Eroare la trimitere", note: "email netrimis" },
  {
    value: "noAddress",
    title: "Netrimis: lipseste adresa de email",
    note: "email netrimis",
  },
  {
    value: "notSet",
    title: "Netrimis: emailul site-ului nu este configurat",
    note: "email netrimis",
  },
];

const receivedAtFormat = new Intl.DateTimeFormat("ro-RO", {
  timeZone: "Europe/Bucharest",
  dateStyle: "short",
  timeStyle: "short",
});

const readOnlyField = (field) => defineField({ ...field, readOnly: true });

const statusField = defineField({
  name: "status",
  title: "Status",
  type: "string",
  initialValue: "new",
  options: {
    list: SUBMISSION_STATUSES.map(({ value, title }) => ({ value, title })),
    layout: "radio",
    direction: "horizontal",
  },
  validation: (Rule) => Rule.required(),
});

const deliveryFields = [
  readOnlyField({ name: "receivedAt", title: "Primit la", type: "datetime" }),
  readOnlyField({
    name: "emailStatus",
    title: "Notificare pe email",
    type: "string",
    options: {
      list: EMAIL_STATUSES.map(({ value, title }) => ({ value, title })),
    },
  }),
  readOnlyField({ name: "emailTo", title: "Email catre", type: "string" }),
];

const preview = {
  select: {
    name: "name",
    companyName: "companyName",
    status: "status",
    emailStatus: "emailStatus",
    receivedAt: "receivedAt",
  },
  prepare({ name, companyName, status, emailStatus, receivedAt }) {
    return {
      title: name,
      subtitle: [
        SUBMISSION_STATUSES.find((item) => item.value === status)?.title,
        EMAIL_STATUSES.find((item) => item.value === emailStatus)?.note,
        receivedAt && receivedAtFormat.format(new Date(receivedAt)),
        companyName,
      ]
        .filter(Boolean)
        .join(" · "),
    };
  },
};

export const contactMessage = defineType({
  name: "contactMessage",
  title: "Mesaj",
  type: "document",
  fields: [
    statusField,
    readOnlyField({ name: "name", title: "Nume", type: "string" }),
    readOnlyField({ name: "phone", title: "Telefon", type: "string" }),
    readOnlyField({ name: "email", title: "Email", type: "string" }),
    readOnlyField({ name: "message", title: "Mesaj", type: "text", rows: 8 }),
    readOnlyField({
      name: "companyName",
      title: "Firma",
      type: "string",
      description: "Gol cand mesajul vine din pagina Contact.",
    }),
    readOnlyField({ name: "companySlug", title: "Slug firma", type: "string" }),
    ...deliveryFields,
  ],
  preview,
});

export const registrationRequest = defineType({
  name: "registrationRequest",
  title: "Cerere de inscriere",
  type: "document",
  fields: [
    statusField,
    readOnlyField({ name: "companyName", title: "Nume firma", type: "string" }),
    readOnlyField({ name: "name", title: "Nume", type: "string" }),
    readOnlyField({ name: "phone", title: "Telefon", type: "string" }),
    readOnlyField({ name: "email", title: "Email", type: "string" }),
    readOnlyField({ name: "countyName", title: "Judet", type: "string" }),
    readOnlyField({ name: "cityName", title: "Localitate", type: "string" }),
    readOnlyField({
      name: "description",
      title: "Descriere firma",
      type: "text",
      rows: 8,
    }),
    ...deliveryFields,
  ],
  preview,
});
