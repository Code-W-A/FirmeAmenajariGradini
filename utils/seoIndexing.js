import { canonicalUrl } from "./siteUrl";

export function seoCanonical(path, seo) {
  const override = seo?.canonical?.trim();
  if (override && /^(\/(?!\/)|https?:\/\/)/i.test(override)) {
    try {
      return canonicalUrl(override);
    } catch {
      return canonicalUrl(path);
    }
  }
  return canonicalUrl(path);
}

export function isIndexablePage(path, seo) {
  return seo?.noIndex !== true && seoCanonical(path, seo) === canonicalUrl(path);
}

// Pages that are indexable only with their own body text from Sanity. Their
// built-in fallbacks are placeholders (legal) or generic copy (about, how it
// works, services) and must not compete in search.
const CMS_CONTENT_REQUIRED_SLUGS = new Set([
  "terms",
  "politica-confidentialitate",
  "politica-cookie",
  "despre-noi",
  "cum-functioneaza",
  "service",
]);

export function staticPageSeo(slug, page) {
  return {
    ...page?.seo,
    noIndex: page?.seo?.noIndex === true || (CMS_CONTENT_REQUIRED_SLUGS.has(slug) && !page?.hasBodyText),
  };
}

export function landingPageSeo(page) {
  return {
    ...page?.seo,
    noIndex:
      page?.seo?.noIndex === true ||
      !(page?.intro?.trim() || page?.hasBodyText) ||
      !(page?.matchingCompanyCount > 0),
  };
}

// A county page is indexable only while it lists at least one published company.
export function countySeo(county) {
  return {
    ...county?.seo,
    noIndex: county?.seo?.noIndex === true || !(county?.companyCount > 0),
  };
}

export function isIndexableCounty(county) {
  return Boolean(county?.slug) && isIndexablePage(`/judet/${county.slug}`, countySeo(county));
}
