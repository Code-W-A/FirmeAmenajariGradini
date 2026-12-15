import { getApps, initializeApp } from "firebase/app";
import { collection, doc, getFirestore, setDoc } from "firebase/firestore/lite";

// Server-side Firestore for the public forms (route handlers only). It uses
// the lite SDK, so nothing of Firebase reaches the public pages' JavaScript.
const APP_NAME = "server-forms";

function firestore() {
  const app =
    getApps().find((item) => item.name === APP_NAME) ||
    initializeApp(
      {
        apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
        authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
        projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
        appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
      },
      APP_NAME
    );
  return getFirestore(app);
}

// "15-12-2026" and "11:42" in Romanian time, the format the admin screens show.
function romanianDateTime(date) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Bucharest",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(date)
      .map((part) => [part.type, part.value])
  );
  return {
    firstUploadDate: `${parts.day}-${parts.month}-${parts.year}`,
    firstUploadTime: `${parts.hour}:${parts.minute}`,
  };
}

// Stores a public form submission with the fields the admin screens read.
// They sort by the numeric `id`: a timestamp keeps that order without
// counting the collection, which would need public read access to it.
export async function saveSubmission(collectionName, data) {
  const ref = doc(collection(firestore(), collectionName));
  const now = new Date();
  await setDoc(ref, {
    ...data,
    documentId: ref.id,
    id: now.getTime(),
    ...romanianDateTime(now),
  });
  return ref.id;
}
