import Service from "@/components/service";
import { BreadcrumbsJsonLd } from "@/components/common/JsonLd";
import StaticPageContent from "@/components/sanity/StaticPageContent";
import { getStaticPageBySlug } from "@/lib/sanity/queries";
import { getStaticPageMetadata } from "@/lib/sanity/staticPage";

const BREADCRUMBS = [
  { name: "Acasa", path: "/" },
  { name: "Servicii", path: "/service" },
];

const fallbackMetadata = {
  title: "Servicii",
  description: "Servicii de amenajari gradini si spatii verzi.",
};

export async function generateMetadata() {
  return getStaticPageMetadata("service", fallbackMetadata);
}

const index = async () => {
  const page = await getStaticPageBySlug("service");
  return (
    <>
      <BreadcrumbsJsonLd items={BREADCRUMBS} />
      {page ? (
        <StaticPageContent page={page} breadcrumbs={BREADCRUMBS} />
      ) : (
        <Service breadcrumbs={BREADCRUMBS} />
      )}
    </>
  );
};

export default index;
