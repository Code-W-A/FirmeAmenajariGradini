import { getSitemapContent } from "@/lib/sanity/queries";
import { matchRedirect, STATIC_REDIRECTS } from "@/lib/sanity/redirects";
import { canonicalUrl } from "@/utils/siteUrl";
import { countySeo, isIndexablePage, landingPageSeo, staticPageSeo } from "@/utils/seoIndexing";
import { buildCompanyPath } from "@/utils/companyPath";
import { companyListPath, companyPageCount } from "@/utils/companyList";
import { isReservedSlug } from "@/utils/reservedPaths";

export const revalidate = 60;

const CMS_STATIC_SLUGS = [
  "contact",
  "cum-functioneaza",
  "despre-noi",
  "inscrie-firma",
  "politica-confidentialitate",
  "politica-cookie",
  "service",
  "terms",
];

function lastModified(...dates) {
  for (const date of dates) {
    if (!date) continue;
    const parsed = new Date(date);
    if (!Number.isNaN(parsed.getTime())) return parsed.toISOString();
  }
}

const newest = (rows) =>
  lastModified(rows.map((row) => row._updatedAt).sort().at(-1));

async function sitemapEntries() {
  const { staticPages, counties, landings, companies, companyCount, articles, redirects } =
    await getSitemapContent();
  const staticPagesBySlug = new Map(staticPages.map((page) => [page.slug, page]));
  const redirectRules = [...STATIC_REDIRECTS, ...redirects];
  const entries = new Map();

  function add(path, { seo, date, image } = {}) {
    if (!isIndexablePage(path, seo) || matchRedirect(redirectRules, path)) return;
    const url = canonicalUrl(path);
    if (entries.has(url)) return;
    entries.set(url, {
      url,
      ...(date && { lastModified: date }),
      ...(image && { image }),
    });
  }

  // These pages change with what they list.
  add("/", { date: newest(companies) });
  add("/amenajari-gradini", { date: newest(companies) });
  add("/blog", { date: newest(articles) });
  CMS_STATIC_SLUGS.forEach((slug) => {
    const page = staticPagesBySlug.get(slug);
    add(`/${slug}`, { seo: staticPageSeo(slug, page), date: lastModified(page?._updatedAt) });
  });

  counties.forEach((county) => {
    add(`/judet/${county.slug}`, { seo: countySeo(county), date: lastModified(county._updatedAt) });
  });
  landings.forEach((page) => {
    if (!isReservedSlug(page.slug)) {
      add(`/${page.slug}`, { seo: landingPageSeo(page), date: lastModified(page._updatedAt) });
    }
  });
  companies.forEach((company) => {
    // Resolves even when the stored slug is not normalized (getCompanyBySlug).
    const path = buildCompanyPath(company);
    if (path) {
      add(path, { seo: company.seo, date: lastModified(company._updatedAt), image: company.image });
    }
  });
  for (let page = 2; page <= companyPageCount(companyCount); page++) {
    add(companyListPath(page));
  }
  articles.forEach(({ slug, seo, _updatedAt, publishedAt, image }) => {
    add(`/blog/${slug}`, { seo, date: lastModified(_updatedAt, publishedAt), image });
  });

  return [...entries.values()];
}

function xmlEscape(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

// Route handler instead of app/sitemap.js: Next 14 drops `images` from
// MetadataRoute.Sitemap, so the XML (with the image namespace) is built here.
export async function GET() {
  const entries = await sitemapEntries();
  const urls = entries
    .map(({ url, lastModified, image }) =>
      [
        "<url>",
        `<loc>${xmlEscape(url)}</loc>`,
        lastModified ? `<lastmod>${xmlEscape(lastModified)}</lastmod>` : "",
        image
          ? `<image:image><image:loc>${xmlEscape(image)}</image:loc></image:image>`
          : "",
        "</url>",
      ]
        .filter(Boolean)
        .join("\n")
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
