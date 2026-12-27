"use client";

import { GoogleAnalytics } from "@next/third-parties/google";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { PURPOSES } from "@/lib/consent";
import { isPrivatePath } from "@/utils/reservedPaths";
import {
  allowAnalytics,
  onCookieSettings,
  saveConsent,
  storeProof,
  useConsent,
} from "./consent";

// Asks before the site uses Google Analytics and Google Maps, and loads
// Analytics only after a yes. "Setări cookie" in the footer opens it again.
const CookieBanner = ({ gaId }) => {
  const isPrivate = isPrivatePath(usePathname());
  const consent = useConsent();
  const statistics = consent.allows("statistici");
  const [reopened, setReopened] = useState(false);
  const panel = useRef(null);
  const openedFrom = useRef(null);

  useEffect(() => {
    if (gaId && consent.known) allowAnalytics(gaId, statistics);
  }, [gaId, consent.known, statistics]);

  useEffect(() => {
    if (consent.needsProof) storeProof();
  }, [consent.needsProof]);

  useEffect(
    () =>
      onCookieSettings(() => {
        openedFrom.current = document.activeElement;
        setReopened(true);
      }),
    []
  );

  useEffect(() => {
    if (reopened) panel.current?.focus();
  }, [reopened]);

  if (isPrivate) return null;

  // The banner comes with the page's HTML, before the answer is known. Its
  // choices are forms because React then keeps a choice made before the scripts
  // have loaded.
  const choose = (form) => {
    saveConsent(form.getAll("scop"));
    if (!reopened) return;
    setReopened(false);
    openedFrom.current?.focus();
  };

  return (
    <>
      {gaId && statistics && <GoogleAnalytics gaId={gaId} />}
      {(reopened || !consent.answered) && (
        <section
          ref={panel}
          className="cookie-banner"
          aria-label="Setări cookie"
          tabIndex={-1}
          data-early={consent.known ? undefined : ""}
          data-nosnippet=""
        >
          <p>
            Cu acordul tău folosim Google Analytics, ca să vedem ce pagini sunt
            utile, și Google Maps, ca să arătăm harta firmelor. Site-ul merge și
            fără ele. Îți poți schimba alegerea oricând din „Setări cookie”, în
            josul paginii. Detalii în{" "}
            <Link href="/politica-cookie">Politica de cookie-uri</Link>.
          </p>
          <form className="cookie-banner-choices" action={choose}>
            <button type="submit">Refuz</button>
            <button type="submit" name="scop" value={PURPOSES.join(".")}>
              Accept
            </button>
          </form>
          <details open={reopened}>
            <summary>Alege separat</summary>
            <form action={choose}>
              <label>
                <input
                  type="checkbox"
                  name="scop"
                  value="statistici"
                  defaultChecked={statistics}
                />
                Statistici (Google Analytics)
              </label>
              <label>
                <input
                  type="checkbox"
                  name="scop"
                  value="harti"
                  defaultChecked={consent.allows("harti")}
                />
                Hărți (Google Maps)
              </label>
              <button type="submit">Salvează alegerea</button>
            </form>
          </details>
        </section>
      )}
    </>
  );
};

export default CookieBanner;
