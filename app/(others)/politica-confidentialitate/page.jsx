import { BreadcrumbsJsonLd } from "@/components/common/JsonLd";
import LegalPageFallback from "@/components/sanity/LegalPageFallback";
import StaticPageContent from "@/components/sanity/StaticPageContent";
import { getStaticPageBySlug } from "@/lib/sanity/queries";
import { getStaticPageMetadata } from "@/lib/sanity/staticPage";

const BREADCRUMBS = [
  { name: "Acasa", path: "/" },
  { name: "Politica de confidentialitate", path: "/politica-confidentialitate" },
];

const fallbackMetadata = {
  title: "Politica de confidentialitate",
  description:
    "Cum prelucram datele utilizatorilor portalului FirmeAmenajariGradini.ro.",
};

export async function generateMetadata() {
  return getStaticPageMetadata("politica-confidentialitate", fallbackMetadata);
}

const index = async () => {
  const page = await getStaticPageBySlug("politica-confidentialitate");
  return (
    <>
      <BreadcrumbsJsonLd items={BREADCRUMBS} />
      {page?.hasBodyText ? <StaticPageContent page={page} breadcrumbs={BREADCRUMBS} /> : <LegalPageFallback breadcrumbs={BREADCRUMBS} title="Politica de confidențialitate" />}
    </>
  );
};

export default index;
