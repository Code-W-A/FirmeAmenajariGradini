"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import CompanyCard from "./CompanyCard";
import { SEARCH_PARAMS } from "@/utils/searchDestination";

function resultsHeading(count, query, filtre = {}) {
  const parts = [`${count} ${count === 1 ? "rezultat" : "rezultate"}`];
  if (query) parts.push(`pentru „${query}”`);
  if (filtre.categorie) parts.push(`- ${filtre.categorie}`);
  if (filtre.localitate) parts.push(`in ${filtre.localitate}`);
  return parts.join(" ");
}

// Without search parameters it shows the server-rendered list (children)
// untouched. With ?slug= (free text), ?localitate= or ?categorie= it replaces
// it with the results fetched from /api/firme.
export default function CompanySearchResults({ judet, children }) {
  const searchParams = useSearchParams();
  const query = (searchParams.get(SEARCH_PARAMS.text) || "").trim();
  const localitate = (searchParams.get(SEARCH_PARAMS.city) || "").trim();
  const categorie = (searchParams.get(SEARCH_PARAMS.category) || "").trim();
  const key = [query, localitate, categorie].join("|");
  const active = Boolean(query || localitate || categorie);
  const pathname = usePathname();
  const [state, setState] = useState({ key: "", firme: [], filtre: {}, loading: false });

  useEffect(() => {
    if (!active) return;
    const controller = new AbortController();
    setState({ key, firme: [], filtre: {}, loading: true });
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (localitate) params.set("localitate", localitate);
    if (categorie) params.set("categorie", categorie);
    if (judet) params.set("judet", judet);
    fetch(`/api/firme?${params}`, { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : { firme: [] }))
      .then((data) =>
        setState({ key, firme: data.firme || [], filtre: data.filtre || {}, loading: false })
      )
      .catch((error) => {
        if (error.name !== "AbortError") {
          setState({ key, firme: [], filtre: {}, loading: false });
        }
      });
    return () => controller.abort();
  }, [active, key, query, localitate, categorie, judet]);

  if (!active) return children;

  const loading = state.loading || state.key !== key;
  return (
    <div className="row">
      <div className="col-lg-12 mb20">
        <p className="fz18 mb10">
          {loading
            ? "Cautam firmele potrivite..."
            : resultsHeading(state.firme.length, query, state.filtre)}
        </p>
        <Link href={pathname}>Vezi toate firmele</Link>
      </div>
      {!loading && state.firme.length === 0 && (
        <p className="col-lg-12">Nu am gasit firme pentru aceasta cautare.</p>
      )}
      {!loading &&
        state.firme.map((firma) => (
          <CompanyCard key={firma._id || firma.slug} firma={firma} />
        ))}
    </div>
  );
}
