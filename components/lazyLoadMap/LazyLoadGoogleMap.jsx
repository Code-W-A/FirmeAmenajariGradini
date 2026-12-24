"use client";

import { useEffect, useRef, useState } from "react";
import { useConsent } from "@/components/Cookies/consent";

const LazyLoadGoogleMap = ({ firma }) => {
  const [loadMap, setLoadMap] = useState(false);
  const [requested, setRequested] = useState(false);
  // Google Maps loads by itself only for the visitors who agreed to it.
  const allowed = useConsent().allows("harti");
  const containerRef = useRef(null);
  const lat = firma?.coordonate?.lat;
  const lng = firma?.coordonate?.lng;
  const addressQuery = [firma?.adresa, firma?.localitate, firma?.judet]
    .filter((value) => typeof value === "string" && value.trim().length > 0)
    .join(", ");
  const hasCoordinates = Number.isFinite(Number(lat)) && Number.isFinite(Number(lng));
  const hasAddressFallback = addressQuery.length > 0;
  const hasMapLocation = hasCoordinates || hasAddressFallback;
  const place = encodeURIComponent(
    hasCoordinates ? `${lat},${lng}` : addressQuery
  );

  useEffect(() => {
    const mapContainer = containerRef.current;
    if (!allowed || !mapContainer || loadMap) return undefined;

    if (!("IntersectionObserver" in window)) {
      setLoadMap(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoadMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px 0px" }
    );

    observer.observe(mapContainer);

    return () => {
      observer.disconnect();
    };
  }, [allowed, loadMap]);

  if (!hasMapLocation) return null;

  return (
    <div
      ref={containerRef}
      id="map-container"
      className={allowed || requested ? undefined : "map-consent"}
    >
      {!allowed && !requested && (
        <>
          <p>
            Harta vine de la Google Maps, care primește adresa ta IP și poate
            folosi cookie-uri.
          </p>
          <button type="button" onClick={() => setRequested(true)}>
            Arată harta
          </button>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${place}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Deschide în Google Maps
          </a>
        </>
      )}
      {(requested || (allowed && loadMap)) && (
        <iframe
          title="Google Map"
          src={`https://www.google.com/maps?q=${place}&z=15&output=embed`}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
        ></iframe>
      )}
    </div>
  );
};

export default LazyLoadGoogleMap;
