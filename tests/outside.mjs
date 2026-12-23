// Stand-ins for the packages listed in tests/setup.mjs. `outside` holds what
// they received and what they should answer.
export const outside = {};

export function resetOutside() {
  Object.assign(outside, {
    companies: {}, // slug -> company, as the site's queries return it
    sanity: new Map(), // _id -> document
    firestore: [], // { collection, data }
    emails: [],
    sanityDown: false,
    firestoreDown: false,
    smtpDown: false,
  });
}
resetOutside();

const failIf = (down, name) => {
  if (down) throw new Error(`${name} is down`);
};

// next-sanity
export const groq = String.raw;
export const createClient = () => ({
  withConfig: createClient,
  fetch: async (query, params) => outside.companies[params.slug] ?? null,
  create: async (doc) => {
    failIf(outside.sanityDown, "Sanity");
    // As sent: JSON leaves out the undefined fields.
    outside.sanity.set(doc._id, JSON.parse(JSON.stringify(doc)));
  },
  patch: (id) => ({
    set: (fields) => ({
      commit: async () => void Object.assign(outside.sanity.get(id), fields),
    }),
  }),
});

// nodemailer
export default {
  createTransport: (options) => ({
    sendMail: async (email) => {
      failIf(outside.smtpDown, "SMTP");
      outside.emails.push({ ...email, options });
    },
  }),
};

// firebase
export const getApps = () => [];
export const initializeApp = () => ({});
export const getFirestore = () => ({});
export const collection = (db, name) => name;
export const doc = (name) => ({ id: "firestore-id", collection: name });
export const setDoc = async (ref, data) => {
  failIf(outside.firestoreDown, "Firestore");
  outside.firestore.push({ collection: ref.collection, data });
};

// sanity
export const defineType = (type) => type;
export const defineField = (field) => field;
