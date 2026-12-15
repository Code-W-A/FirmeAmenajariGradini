import { canonicalUrl } from "@/utils/siteUrl";
import InscrieClinica from "@/components/inscrie-firma";
import JsonLd, { BreadcrumbsJsonLd } from "@/components/common/JsonLd";
import StaticPageContent from "@/components/sanity/StaticPageContent";
import { getStaticPageBySlug } from "@/lib/sanity/queries";
import { getStaticPageMetadata } from "@/lib/sanity/staticPage";

const BREADCRUMBS = [
  { name: "Acasa", path: "/" },
  { name: "Inscrie firma", path: "/inscrie-firma" },
];

const fallbackMetadata = {
  title: "Inscrie-ti firma in director",
  description:
    "Inscrie-ti firma de amenajari gradini in cel mai mare director din Romania si atrage clienti locali.",
};

export async function generateMetadata() {
  return getStaticPageMetadata("inscrie-firma", fallbackMetadata);
}

const index = async () => {
  const page = await getStaticPageBySlug("inscrie-firma");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    url: canonicalUrl("/inscrie-firma"),
    name: "Inscrie-ti firma in director",
    description:
      "Inscrie-ti firma de amenajari gradini in cel mai mare director din Romania si atrage clienti locali.",
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <BreadcrumbsJsonLd items={BREADCRUMBS} />
      <InscrieClinica
        breadcrumbs={BREADCRUMBS}
        hasEditorialHeading={Boolean(page)}
        editorial={page && <StaticPageContent page={page} withLayout={false} />}
      />
    </>
  );
};

export default index;
