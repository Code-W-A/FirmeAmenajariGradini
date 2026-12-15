import { canonicalUrl } from "@/utils/siteUrl";
import AboutUs from "@/components/about-us";
import JsonLd, { BreadcrumbsJsonLd } from "@/components/common/JsonLd";
import StaticPageContent from "@/components/sanity/StaticPageContent";
import { getStaticPageBySlug } from "@/lib/sanity/queries";
import { getStaticPageMetadata } from "@/lib/sanity/staticPage";

const BREADCRUMBS = [
  { name: "Acasa", path: "/" },
  { name: "Despre noi", path: "/despre-noi" },
];

const fallbackMetadata = {
  title: "Despre noi",
  description:
    "Afla mai multe despre FirmeAmenajariGradina.ro – directorul national de firme de amenajari gradini si spatii verzi.",
};

export async function generateMetadata() {
  return getStaticPageMetadata("despre-noi", fallbackMetadata);
}

const index = async () => {
  const page = await getStaticPageBySlug("despre-noi");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: canonicalUrl("/despre-noi"),
    name: "Despre FirmeAmenajariGradina.ro",
    description:
      "Afla mai multe despre FirmeAmenajariGradina.ro – directorul national de firme de amenajari gradini si spatii verzi.",
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <BreadcrumbsJsonLd items={BREADCRUMBS} />

      {page ? (
        <StaticPageContent page={page} breadcrumbs={BREADCRUMBS} />
      ) : (
        <AboutUs breadcrumbs={BREADCRUMBS} />
      )}
    </>
  );
};

export default index;
