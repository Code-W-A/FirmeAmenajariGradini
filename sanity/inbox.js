import {
  contactMessage,
  registrationRequest,
  SUBMISSION_STATUSES,
} from "./schemas/submissions";

// The Studio side of the public forms: a list for each kind of submission.

const TYPES = [contactMessage.name, registrationRequest.name];

// The Studio gives new and duplicated documents an _id without a dot, which
// anyone can read (see lib/forms/inbox.js). Submissions hold personal data,
// so here they can be deleted, but neither created nor duplicated.
export const inboxDocumentOptions = {
  newDocumentOptions: (prev) =>
    prev.filter(({ templateId }) => !TYPES.includes(templateId)),
  actions: (prev, { schemaType }) =>
    TYPES.includes(schemaType)
      ? prev.filter(({ action }) => action !== "duplicate")
      : prev,
};

const submissionList = (S, type, title, status) =>
  S.documentList()
    .title(title)
    .schemaType(type)
    .apiVersion("2025-02-19")
    .filter(status ? "_type == $type && status == $status" : "_type == $type")
    .params(status ? { type, status } : { type })
    .defaultOrdering([{ field: "receivedAt", direction: "desc" }]);

const inboxListItem = (S, type, title) =>
  S.listItem()
    .id(type)
    .title(title)
    .child(
      S.list()
        .id(type)
        .title(title)
        .items([
          ...SUBMISSION_STATUSES.map(({ value, listTitle }) =>
            S.listItem()
              .id(value)
              .title(listTitle)
              .child(submissionList(S, type, listTitle, value))
          ),
          S.divider(),
          S.listItem()
            .id("all")
            .title("Toate")
            .child(submissionList(S, type, "Toate")),
        ])
    );

export const inboxListItems = (S) => [
  inboxListItem(S, contactMessage.name, "Mesaje"),
  inboxListItem(S, registrationRequest.name, "Cereri de inscriere"),
];
