import { NextResponse } from "next/server";
import {
  getCities,
  getCompaniesByCountySlug,
  getPublishedCompanies,
  getServiceCategories,
} from "@/lib/sanity/queries";
import { searchCompanies } from "@/utils/companySearch";
import { isValidSlug } from "@/utils/slugify";

export const dynamic = "force-dynamic";

const MAX_QUERY = 80;
const MAX_RESULTS = 96;

function slugParam(searchParams, name) {
  const value = String(searchParams.get(name) || "").trim().toLowerCase();
  return isValidSlug(value) ? value : "";
}

// Search behind ?slug= (free text), ?localitate= and ?categorie= on
// /amenajari-gradini and /judet/[id]. The pages stay static (ISR); the browser
// calls this endpoint only when one of those parameters is present.
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const q = String(searchParams.get("q") || "").trim().slice(0, MAX_QUERY);
  const judet = slugParam(searchParams, "judet");
  const localitate = slugParam(searchParams, "localitate");
  const categorie = slugParam(searchParams, "categorie");

  if (!q && !localitate && !categorie) {
    return NextResponse.json({ firme: [], filtre: {} });
  }

  const [companies, cities, categories] = await Promise.all([
    judet
      ? getCompaniesByCountySlug(judet)
      : getPublishedCompanies({ limit: 10000 }),
    localitate ? getCities() : [],
    categorie ? getServiceCategories() : [],
  ]);

  const firme = searchCompanies(companies, { q, localitate, categorie })
    .slice(0, MAX_RESULTS)
    .map((firma) => ({
      _id: firma._id,
      slug: firma.slug,
      siteName: firma.siteName,
      categorie: firma.categorie,
      localitate: firma.localitate,
      localitateSlug: firma.localitateSlug,
      adresa: firma.adresa,
      imagini: { imgs: (firma.imagini?.imgs || []).slice(0, 1) },
    }));

  // Display names of the filters, for the results heading.
  const filtre = {
    localitate: cities.find((city) => city.slug === localitate)?.name || "",
    categorie: categories.find((item) => item.slug === categorie)?.name || "",
  };

  return NextResponse.json(
    { firme, filtre },
    { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } }
  );
}
