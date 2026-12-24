import { BreadcrumbsJsonLd } from "@/components/common/JsonLd";
import LegalPageFallback from "@/components/sanity/LegalPageFallback";
import StaticPageContent from "@/components/sanity/StaticPageContent";
import { getStaticPageBySlug } from "@/lib/sanity/queries";
import { getStaticPageMetadata } from "@/lib/sanity/staticPage";

const BREADCRUMBS = [
  { name: "Acasa", path: "/" },
  { name: "Politica de cookie", path: "/politica-cookie" },
];

const fallbackMetadata = {
  title: "Politica de cookie",
  description:
    "Politica de utilizare a fisierelor cookie pe FirmeAmenajariGradini.ro.",
};

export async function generateMetadata() {
  return getStaticPageMetadata("politica-cookie", fallbackMetadata);
}

const index = async () => {
  const page = await getStaticPageBySlug("politica-cookie");
  return (
    <>
      <BreadcrumbsJsonLd items={BREADCRUMBS} />
      {page?.hasBodyText ? <StaticPageContent page={page} breadcrumbs={BREADCRUMBS} /> : <LegalPageFallback breadcrumbs={BREADCRUMBS} title="Politica de cookie-uri" />}
    </>
  );
};

export default index;
