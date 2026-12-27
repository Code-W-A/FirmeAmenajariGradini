import SliderStyle from "@/components/listing-style/slider-style";
import JsonLd, { BreadcrumbsJsonLd } from "@/components/common/JsonLd";
import { buildItemListLd } from "@/utils/schemaOrg";
import { canonicalUrl } from "@/utils/siteUrl";
import { DEFAULT_OG_IMAGE } from "@/utils/seoDefaults";
import { pageTitle } from "@/utils/seoTitle";
import ListSearch from "@/components/common/ListSearch";
import {
  getCounties,
  getCities,
  getLandingPageRoutes,
  getPublishedCompanies,
  getServiceCategories,
} from "@/lib/sanity/queries";

// The search form is a client component: pass it only the fields it uses.
const pickOptions = (rows, fields = []) =>
  (rows || [])
    .filter((row) => row?.slug && row?.siteName)
    .map((row) => ({
      slug: row.slug,
      siteName: row.siteName,
      ...Object.fromEntries(fields.map((field) => [field, row[field]])),
    }));

const BREADCRUMBS = [
  { name: "Acasa", path: "/" },
  { name: "Cauta", path: "/cauta" },
];

export const metadata = {
  title: pageTitle("Cauta firme de amenajari spatii verzi"),
  description:
    "Cauta un furnizor de servicii de amenajari spatii verzi in apropiere si solicita o oferta personalizata.",
  openGraph: {
    title: "Cauta firme de amenajari spatii verzi",
    description:
      "Cauta un furnizor de servicii de amenajari spatii verzi in apropiere si solicita o oferta personalizata.",
    url: canonicalUrl("/amenajari-gradini"),
    images: [DEFAULT_OG_IMAGE],
  },
  // The same companies as /amenajari-gradini, with a search form: that page is
  // the one for Google.
  alternates: {
    canonical: canonicalUrl("/amenajari-gradini"),
  },
};

export const revalidate = 60; // revalidate at most every minute , hour at 3600

export async function getServerData(params) {
  try {
    const [judete, categorii, localitati, firme, landingRoutes] = await Promise.all([
      getCounties(),
      getServiceCategories(),
      getCities(),
      getPublishedCompanies({ limit: 200 }),
      getLandingPageRoutes(),
    ]);
    return { judete, categorii, localitati, firme, landingRoutes };
  } catch (error) {
    console.error("Failed to fetch locations:", error);
    return { judete: [], categorii: [], localitati: [], firme: [], landingRoutes: [] };
  }
}

const index = async props => {
  const params = await props.params;
  const data = await getServerData(params);

  const webPageLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Cauta firme de amenajari spatii verzi",
    description:
      "Cauta un furnizor de servicii de amenajari spatii verzi in apropiere si solicita o oferta personalizata.",
    url: canonicalUrl("/cauta"),
  };

  const itemListLd = buildItemListLd(data.firme);

  return (
    <>
      <JsonLd data={webPageLd} />
      <JsonLd data={itemListLd} />
      <BreadcrumbsJsonLd items={BREADCRUMBS} />

      <SliderStyle
        params={params.clinici}
        judete={data.judete}
        categorii={data.categorii}
        localitati={data.localitati}
        firme={data.firme}
        renderMode="listing"
        h1Title="Cauta firme de amenajari gradini si spatii verzi"
        breadcrumbs={BREADCRUMBS}
        searchForm={
          <ListSearch
            className="mt0"
            judete={pickOptions(data.judete)}
            categorii={pickOptions(data.categorii)}
            localitati={pickOptions(data.localitati, ["countySlug"])}
            landingRoutes={data.landingRoutes}
          />
        }
      />
    </>
  );
};

export default index;
