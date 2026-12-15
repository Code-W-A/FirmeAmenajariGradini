import { slugify } from "./slugify";

function normalizeLocalitateSlug(localitateSlug, localitate) {
  const fromReference = slugify(localitateSlug || "");
  if (fromReference) return fromReference;

  const fromName = slugify(localitate || "");
  if (fromName) return fromName;

  return "localitate-necunoscuta";
}

// Company pages are looked up by slug only (getCompanyBySlug resolves the
// normalized form), so a company without a usable slug has no URL: a slug
// derived from its name would never resolve.
export function buildCompanyPath(company) {
  if (!company) return null;

  const companySlug = slugify(company.slug || "");
  if (!companySlug) return null;

  const localitateSlug = normalizeLocalitateSlug(
    company.localitateSlug,
    company.localitate
  );

  return `/firme-amenajari-gradini/${localitateSlug}/${companySlug}`;
}
