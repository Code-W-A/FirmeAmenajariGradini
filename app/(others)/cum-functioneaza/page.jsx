import { canonicalUrl } from "@/utils/siteUrl";
import HowItWorks from "@/components/how-it-works";
import JsonLd, { BreadcrumbsJsonLd } from "@/components/common/JsonLd";
import StaticPageContent from "@/components/sanity/StaticPageContent";
import { getStaticPageBySlug } from "@/lib/sanity/queries";
import { getStaticPageMetadata } from "@/lib/sanity/staticPage";

const BREADCRUMBS = [
  { name: "Acasa", path: "/" },
  { name: "Cum functioneaza", path: "/cum-functioneaza" },
];

const fallbackMetadata = {
  title: "Cum functioneaza portalul",
  description:
    "Afla cum gasesti rapid o firma de amenajari gradini pe FirmeAmenajariGradini.ro si cum soliciti o oferta personalizata.",
};

export async function generateMetadata() {
  return getStaticPageMetadata("cum-functioneaza", fallbackMetadata);
}

const index = async () => {
  const page = await getStaticPageBySlug("cum-functioneaza");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    url: canonicalUrl("/cum-functioneaza"),
    name: "Cum functioneaza portalul",
    description:
      "Afla cum gasesti rapid o firma de amenajari gradini pe FirmeAmenajariGradini.ro si cum soliciti o oferta personalizata.",
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <BreadcrumbsJsonLd items={BREADCRUMBS} />

      {page ? (
        <StaticPageContent page={page} breadcrumbs={BREADCRUMBS} />
      ) : (
        <HowItWorks breadcrumbs={BREADCRUMBS} />
      )}
    </>
  );
};

export default index;
