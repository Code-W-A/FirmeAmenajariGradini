// Seed demo garden companies into Firestore `Firme` and linked `Imagini`.
// Usage: node scripts/seed-demo-firme.mjs

import fs from "node:fs";
import path from "node:path";
import { initializeApp } from "firebase/app";
import {
  collection,
  doc,
  getDocs,
  getFirestore,
  setDoc,
} from "firebase/firestore";
function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, "utf8");
  content.split(/\r?\n/).forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) return;
    const eqIdx = trimmed.indexOf("=");
    if (eqIdx === -1) return;
    const key = trimmed.slice(0, eqIdx).trim();
    let value = trimmed.slice(eqIdx + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!(key in process.env)) process.env[key] = value;
  });
}

function slugify(str) {
  return String(str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 96);
}

function nowStamp() {
  const now = new Date();
  const day = String(now.getDate()).padStart(2, "0");
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  return {
    date: `${day}-${month}-${now.getFullYear()}`,
    time: `${hours}:${minutes}`,
  };
}

const FIRMS = [
  {
    key: "gradini-vesele-voluntari",
    siteName: "Gradini Vesele Voluntari",
    judet: "Ilfov",
    localitate: "Voluntari",
    citySlug: "voluntari-ilfov",
    countySlug: "ilfov",
    adresa: "Strada Libertatii 18, Voluntari",
    codPostal: "077190",
    telefonUnu: "0722 410 118",
    telefonDoi: "031 410 2201",
    emailUnu: "contact@gradinivesele-demo.ro",
    websiteUnu: "https://gradinivesele-demo.ro",
    lat: 44.492,
    lng: 26.173,
    price: "De la 75 lei/mp pentru gazon si de la 1.400 lei pentru proiect",
    hours: "Luni-vineri 08:00-18:00, sambata 09:00-13:00",
    opens: "08:00",
    closes: "18:00",
    saturday: true,
    text: "Echipa din Voluntari amenajeaza gradini de casa, peluze si terase verzi pentru cartierele de nord ale Bucurestiului. Lucrarile includ pregatirea solului, sistem de irigatii si plantare de arbusti.",
  },
  {
    key: "atelier-otopeni",
    siteName: "Atelier Gradini Otopeni",
    judet: "Ilfov",
    localitate: "Otopeni",
    citySlug: "otopeni-ilfov",
    countySlug: "ilfov",
    adresa: "Calea Bucurestilor 92, Otopeni",
    codPostal: "075100",
    telefonUnu: "0733 220 441",
    telefonDoi: "031 220 4410",
    emailUnu: "office@atelier-otopeni-demo.ro",
    websiteUnu: "https://atelier-otopeni-demo.ro",
    lat: 44.55,
    lng: 26.07,
    price: "Proiect de la 1.800 lei, intretinere lunara de la 450 lei",
    hours: "Luni-vineri 08:30-17:30",
    opens: "08:30",
    closes: "17:30",
    text: "Atelierul din Otopeni face proiecte de peisagistica pentru curti noi si replantari dupa constructii. Livreaza gazon rulou, borduri si iluminat de alei.",
  },
  {
    key: "cluj-peisaj",
    siteName: "Cluj Peisaj Studio",
    judet: "Cluj",
    localitate: "Cluj-Napoca",
    citySlug: "cluj-napoca-cluj",
    countySlug: "cluj",
    adresa: "Strada Memorandumului 14, Cluj-Napoca",
    codPostal: "400114",
    telefonUnu: "0740 155 903",
    telefonDoi: "0264 155 903",
    emailUnu: "salut@clujpeisaj-demo.ro",
    websiteUnu: "https://clujpeisaj-demo.ro",
    lat: 46.771,
    lng: 23.59,
    price: "De la 90 lei/mp, consultanta la fata locului 250 lei",
    hours: "Luni-vineri 09:00-18:00, sambata 09:00-14:00",
    opens: "09:00",
    closes: "18:00",
    saturday: true,
    text: "Studio de peisagistica din Cluj-Napoca, cu proiecte pentru curti urbane, acoperisuri verzi mici si gradini de legume ridicate. Plantele sunt alese pentru climatul de deal.",
  },
  {
    key: "turda-verde",
    siteName: "Turda Verde Concept",
    judet: "Cluj",
    localitate: "Turda",
    citySlug: "turda-cluj",
    countySlug: "cluj",
    adresa: "Piata Republicii 7, Turda",
    codPostal: "401030",
    telefonUnu: "0751 660 214",
    telefonDoi: "0264 310 214",
    emailUnu: "contact@turdaverde-demo.ro",
    websiteUnu: "https://turdaverde-demo.ro",
    lat: 46.566,
    lng: 23.785,
    price: "De la 60 lei/mp pentru gazon, gard viu de la 35 lei/ml",
    hours: "Luni-vineri 08:00-17:00",
    opens: "08:00",
    closes: "17:00",
    text: "Firma din Turda care reface gradini vechi, monteaza sisteme de udare prin picurare si intretine spatii verzi la case si pensiuni din zona.",
  },
  {
    key: "timisoara-garden",
    siteName: "Timisoara Garden Lab",
    judet: "Timis",
    localitate: "Timisoara",
    citySlug: "timisoara-timis",
    countySlug: "timis",
    adresa: "Bulevardul Take Ionescu 46, Timisoara",
    codPostal: "300062",
    telefonUnu: "0726 880 331",
    telefonDoi: "0256 880 331",
    emailUnu: "hello@timisoaragarden-demo.ro",
    websiteUnu: "https://timisoaragarden-demo.ro",
    lat: 45.756,
    lng: 21.229,
    price: "De la 85 lei/mp, proiect 3D de la 1.600 lei",
    hours: "Luni-vineri 08:00-18:00, sambata 10:00-14:00",
    opens: "08:00",
    closes: "18:00",
    saturday: true,
    text: "Laborator de gradini din Timisoara pentru curti de oras, jardiniere si peluze rezistente la veri secetoase. Include drenaj si alegerea speciilor locale.",
  },
  {
    key: "lugoj-peisaj",
    siteName: "Lugoj Peisagistic",
    judet: "Timis",
    localitate: "Lugoj",
    citySlug: "lugoj-timis",
    countySlug: "timis",
    adresa: "Strada Bucegi 3, Lugoj",
    codPostal: "305500",
    telefonUnu: "0731 445 670",
    telefonDoi: "0256 350 118",
    emailUnu: "office@lugojpeisaj-demo.ro",
    websiteUnu: "https://lugojpeisaj-demo.ro",
    lat: 45.686,
    lng: 21.903,
    price: "De la 55 lei/mp, intretinere sezoniera de la 900 lei",
    hours: "Luni-vineri 08:00-16:30",
    opens: "08:00",
    closes: "16:30",
    text: "Echipa din Lugoj amenajeaza gradini de familie, livezi mici si alei din piatra. Lucreaza in Timis, cu deplasare in satele din jur.",
  },
  {
    key: "litoral-constanta",
    siteName: "Litoral Garden Constanta",
    judet: "Constanta",
    localitate: "Constanta",
    citySlug: "constanta-constanta",
    countySlug: "constanta",
    adresa: "Bulevardul Mamaia 120, Constanta",
    codPostal: "900001",
    telefonUnu: "0721 909 454",
    telefonDoi: "0241 909 454",
    emailUnu: "contact@litoralgarden-demo.ro",
    websiteUnu: "https://litoralgarden-demo.ro",
    lat: 44.189,
    lng: 28.634,
    price: "De la 95 lei/mp, plante rezistente la sare de la 40 lei/buc",
    hours: "Luni-vineri 09:00-18:00, sambata 09:00-13:00",
    opens: "09:00",
    closes: "18:00",
    saturday: true,
    text: "Amenajari pentru curti de la malul marii: specii care tolereaza vantul si sarea, irigatii automate si terase cu jardiniere.",
  },
  {
    key: "mangalia-verde",
    siteName: "Mangalia Verde Marin",
    judet: "Constanta",
    localitate: "Mangalia",
    citySlug: "mangalia-constanta",
    countySlug: "constanta",
    adresa: "Strada Teilor 9, Mangalia",
    codPostal: "905500",
    telefonUnu: "0745 312 808",
    telefonDoi: "0241 750 220",
    emailUnu: "salut@mangaliaverde-demo.ro",
    websiteUnu: "https://mangaliaverde-demo.ro",
    lat: 43.817,
    lng: 28.583,
    price: "De la 70 lei/mp, peluza de la 18 lei/mp montaj",
    hours: "Luni-vineri 08:00-17:00",
    opens: "08:00",
    closes: "17:00",
    text: "Firma din Mangalia pentru gradini de vacanta, spatii verzi la pensiuni si intretinere in extrasezon. Livreaza mulci, arbusti mediteraneeni si gazon.",
  },
  {
    key: "brasov-alpin",
    siteName: "Brasov Alpine Gardens",
    judet: "Brasov",
    localitate: "Brasov",
    citySlug: "brasov-brasov",
    countySlug: "brasov",
    adresa: "Strada Lungano 22, Brasov",
    codPostal: "500001",
    telefonUnu: "0728 640 119",
    telefonDoi: "0268 410 119",
    emailUnu: "contact@brasovalpine-demo.ro",
    websiteUnu: "https://brasovalpine-demo.ro",
    lat: 45.648,
    lng: 25.606,
    price: "De la 110 lei/mp, proiect de la 2.000 lei",
    hours: "Luni-vineri 08:00-17:00, sambata 09:00-12:00",
    opens: "08:00",
    closes: "17:00",
    saturday: true,
    text: "Peisagisti din Brasov pentru gradini de munte, rocarii si plante perene care trec iarna. Fac si intretinere de primavara dupa zapada.",
  },
  {
    key: "rasnov-garden",
    siteName: "Rasnov Garden House",
    judet: "Brasov",
    localitate: "Rasnov",
    citySlug: "rasnov-brasov",
    countySlug: "brasov",
    adresa: "Strada Republicii 5, Rasnov",
    codPostal: "505400",
    telefonUnu: "0736 118 250",
    telefonDoi: "0268 230 441",
    emailUnu: "office@rasnovgarden-demo.ro",
    websiteUnu: "https://rasnovgarden-demo.ro",
    lat: 45.593,
    lng: 25.46,
    price: "De la 65 lei/mp, gard viu de la 30 lei/ml",
    hours: "Luni-vineri 08:30-16:30",
    opens: "08:30",
    closes: "16:30",
    text: "Atelier din Rasnov care amenajeaza curti de cabana, alei si zone de foc. Plantele sunt de clima rece, cu inflorire din mai pana in septembrie.",
  },
];

const PHOTO_URLS = [
  "https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&w=1400&q=80",
];

loadEnvFile(path.resolve(".env.local"));
loadEnvFile(path.resolve(".env"));

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

if (firebaseConfig.projectId !== "firmeamenajarigradini-8cc98") {
  console.error("Refuz: Firestore nu e pe firmeamenajarigradini-8cc98, ci pe", firebaseConfig.projectId);
  process.exit(1);
}

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const stamp = nowStamp();

const judeteSnap = await getDocs(collection(db, "Judete"));
const judeteBySlug = new Map();
judeteSnap.forEach((item) => {
  const name = item.data().siteName;
  if (name) judeteBySlug.set(slugify(name), name);
});

const categoriiSnap = await getDocs(collection(db, "Categorii"));
const categorieName =
  categoriiSnap.docs.map((item) => item.data().siteName).find(Boolean) ||
  "amenajari gradini";

const firmeSnap = await getDocs(collection(db, "Firme"));
let nextFirmaId =
  firmeSnap.docs.reduce((max, item) => Math.max(max, Number(item.data().id) || 0), 0) + 1;
const imaginiSnap = await getDocs(collection(db, "Imagini"));
let nextImagineId =
  imaginiSnap.docs.reduce((max, item) => Math.max(max, Number(item.data().id) || 0), 0) + 1;

let firestoreWritten = 0;

for (let index = 0; index < FIRMS.length; index += 1) {
  const firm = FIRMS[index];
  const judetName = judeteBySlug.get(slugify(firm.judet)) || firm.judet;
  const slug = slugify(`${firm.siteName} ${firm.localitate}`);
  const firmaId = `seed-${firm.key}`;
  const imagineId = `seed-imagini-${firm.key}`;
  const photoUrl = PHOTO_URLS[index % PHOTO_URLS.length];
  const alt = `${firm.siteName}, gradina amenajata in ${firm.localitate}`;
  const metaTitle = (
    `Amenajari gradini in ${firm.localitate}`.length >= 30
      ? `Amenajari gradini in ${firm.localitate}`
      : `Firma de amenajari gradini in ${firm.localitate}`
  ).slice(0, 60);
  const metaDescription = `${firm.text} Pret orientativ: ${firm.price}.`.slice(0, 160);
  const article = `<p>${firm.text}</p><p>Pret orientativ: ${firm.price}.</p><p>Program: ${firm.hours}.</p>`;
  const logo = { finalUri: photoUrl, fileName: `seed-${firm.key}.jpg` };

  await setDoc(doc(db, "Firme", firmaId), {
    siteName: firm.siteName,
    slug,
    metaTitle,
    metaDescription,
    articleContentFirst: article,
    articleContentSecond: "",
    stare: "Publicat",
    categorie: categorieName,
    judet: judetName,
    localitate: firm.localitate,
    localitateQuery: firm.localitate.toLowerCase(),
    judetQuery: judetName.toLowerCase(),
    categorieQuery: String(categorieName).toLowerCase(),
    telefonUnu: firm.telefonUnu,
    telefonDoi: firm.telefonDoi,
    emailUnu: firm.emailUnu,
    emailDoi: "",
    websiteUnu: firm.websiteUnu,
    websiteDoi: "",
    facebook: "",
    googlePlus: "",
    facebookPageId: "",
    codPostal: firm.codPostal,
    adresa: firm.adresa,
    harta: firm.adresa,
    idGalerieFoto: imagineId,
    cuvinteCheieImaginiGalerie: "gradina, gazon, peisaj",
    coordonate: { lat: firm.lat, lng: firm.lng },
    logo,
    documentId: firmaId,
    id: nextFirmaId,
    firstUploadDate: stamp.date,
    firstUploadTime: stamp.time,
  });
  nextFirmaId += 1;
  firestoreWritten += 1;

  await setDoc(doc(db, "Imagini", imagineId), {
    idGalerieFoto: imagineId,
    cuvinteCheieImaginiGalerie: "gradina, gazon, peisaj",
    imagini: { imgs: [{ ...logo, alt }] },
    documentId: imagineId,
    id: nextImagineId,
    firstUploadDate: stamp.date,
    firstUploadTime: stamp.time,
  });
  nextImagineId += 1;

}

const firmeCount = (await getDocs(collection(db, "Firme"))).size;
console.log(
  JSON.stringify({
    project: firebaseConfig.projectId,
    firestoreCollection: "Firme",
    firestoreWritten,
    firestoreFirmeTotal: firmeCount,
    imaginiWritten: firestoreWritten,
    categorie: categorieName,
  })
);
process.exit(0);
