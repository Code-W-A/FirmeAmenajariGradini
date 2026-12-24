import { useSyncExternalStore } from "react";
import { CONSENT_VERSION } from "@/lib/consent";

// The visitor's answer, kept for six months in a cookie:
// "<accepted purposes, or nimic>~<banner version>~<code of the stored proof>".
const SIX_MONTHS = 60 * 60 * 24 * 182;
const CHANGED = "acord-cookies";
const SETTINGS = "setari-cookies";

let lastAnswer = null; // for browsers that refuse every cookie

function readAnswer() {
  const saved = document.cookie.match(/(?:^|; )acord_cookies=([^;]+)/);
  const answer = saved ? saved[1] : lastAnswer;
  return answer?.split("~")[1] === CONSENT_VERSION ? answer : null;
}

function writeAnswer(answer) {
  lastAnswer = answer;
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `acord_cookies=${answer}; Path=/; Max-Age=${SIX_MONTHS}; SameSite=Lax${secure}`;
  window.dispatchEvent(new Event(CHANGED));
}

function listen(event, handler) {
  window.addEventListener(event, handler);
  return () => window.removeEventListener(event, handler);
}

const onChange = (handler) => listen(CHANGED, handler);

export function useConsent() {
  // undefined on the server and while hydrating
  const answer = useSyncExternalStore(onChange, readAnswer, () => undefined);
  const [purposes, , proof] = (answer || "").split("~");
  return {
    known: answer !== undefined,
    answered: Boolean(answer),
    needsProof: Boolean(answer) && purposes !== "nimic" && !proof,
    allows: (purpose) => purposes.split(".").includes(purpose),
  };
}

export const saveConsent = (purposes) =>
  writeAnswer(`${purposes.join(".") || "nimic"}~${CONSENT_VERSION}`);

// Law 506/2004, art. 4 (5^6): the site must be able to prove a consent and its
// moment. If storing the proof fails, the next page tries again.
export async function storeProof() {
  const answer = readAnswer();
  try {
    const response = await fetch("/api/acord", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        scopuri: answer.split("~")[0].split("."),
        versiune: CONSENT_VERSION,
      }),
      keepalive: true,
    });
    const { cod } = await response.json();
    if (cod && readAnswer() === answer) writeAnswer(`${answer}~${cod}`);
  } catch (error) {
    console.error("Acord: dovada nu a fost salvată", error);
  }
}

export const openCookieSettings = () =>
  window.dispatchEvent(new Event(SETTINGS));

export const onCookieSettings = (handler) => listen(SETTINGS, handler);

// A refusal must also stop the Google Analytics that already runs in the page
// and delete the cookies it left behind.
export function allowAnalytics(gaId, allowed) {
  window[`ga-disable-${gaId}`] = !allowed;
  if (allowed) return;

  const labels = window.location.hostname.split(".");
  // Analytics sets its cookies on the widest domain that accepts them.
  const domains = labels.slice(0, -1).map((_, i) => labels.slice(i).join("."));
  document.cookie
    .split("; ")
    .map((cookie) => cookie.split("=")[0])
    .filter((name) => name.startsWith("_ga"))
    .forEach((name) => {
      const expired = `${name}=; Path=/; Max-Age=0`;
      document.cookie = expired;
      domains.forEach((domain) => {
        document.cookie = `${expired}; Domain=${domain}`;
      });
    });
}
