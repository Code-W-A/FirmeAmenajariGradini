import { isReservedSlug } from "./reservedPaths";

const LISTING_PATH = "/amenajari-gradini";

// Query parameters the county page and the national listing filter by, in the
// browser (CompanySearchResults). `slug` is the free-text term.
export const SEARCH_PARAMS = {
  text: "slug",
  city: "localitate",
  category: "categorie",
};

function withParams(path, params) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    const text = String(value || "").trim();
    if (text) query.set(key, text);
  });
  const search = query.toString();
  return search ? `${path}?${search}` : path;
}

function same(left, right) {
  if (!left && !right) return true;
  return left === right;
}

export function findLandingPath(landings, { citySlug, categorySlug } = {}) {
  const rows = (landings || []).filter(
    (row) => row?.slug && !isReservedSlug(row.slug)
  );
  if (!citySlug && !categorySlug) return null;

  if (citySlug && categorySlug) {
    const match = rows.find(
      (row) => row.citySlug === citySlug && row.categorySlug === categorySlug
    );
    return match ? `/${match.slug}` : null;
  }

  const matches = rows.filter(
    (row) =>
      same(row.citySlug, citySlug) && same(row.categorySlug, categorySlug)
  );
  if (matches.length !== 1) return null;
  return `/${matches[0].slug}`;
}

// The landing page whose scope is exactly the selection: the same city and
// category and, without a city, the same county (none for national pages).
function findExactLanding(landings, { countySlug, citySlug, categorySlug }) {
  const matches = (landings || []).filter(
    (row) =>
      row?.slug &&
      !isReservedSlug(row.slug) &&
      same(row.citySlug, citySlug) &&
      same(row.categorySlug, categorySlug) &&
      (citySlug || same(row.countySlug, countySlug))
  );
  return matches.length === 1 ? `/${matches[0].slug}` : null;
}

// Landing pages are static and do not filter, so a search goes to one only
// when it shows exactly what was asked and no free text was typed. Any other
// search goes to the county page or the national listing with its filters as
// query parameters: the selected county and city are never dropped.
export function buildSearchPath({
  countySlug,
  citySlug,
  categorySlug,
  searchKey,
  landings,
} = {}) {
  const text = String(searchKey || "").trim();
  if (!text && (citySlug || categorySlug)) {
    const landing = findExactLanding(landings, {
      countySlug,
      citySlug,
      categorySlug,
    });
    if (landing) return landing;
  }

  return withParams(countySlug ? `/judet/${countySlug}` : LISTING_PATH, {
    [SEARCH_PARAMS.city]: citySlug,
    [SEARCH_PARAMS.category]: categorySlug,
    [SEARCH_PARAMS.text]: text,
  });
}
