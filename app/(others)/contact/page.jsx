import { canonicalUrl } from "@/utils/siteUrl";
import Contact from "@/components/contact";
import JsonLd, { BreadcrumbsJsonLd } from "@/components/common/JsonLd";
import StaticPageContent from "@/components/sanity/StaticPageContent";
import { getStaticPageBySlug } from "@/lib/sanity/queries";
import { getStaticPageMetadata } from "@/lib/sanity/staticPage";

const BREADCRUMBS = [
  { name: "Acasa", path: "/" },
  { name: "Contact", path: "/contact" },
];

const fallbackMetadata = {
  title: "Contact",
  description:
    "Contacteaza echipa FirmeAmenajariGradini.ro pentru intrebari, colaborari sau inscrierea unei firme de amenajari gradini in director.",
};

export async function generateMetadata() {
  return getStaticPageMetadata("contact", fallbackMetadata);
}

const index = async () => {
  const page = await getStaticPageBySlug("contact");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    url: canonicalUrl("/contact"),
    name: "Contact – FirmeAmenajariGradini.ro",
    description:
      "Contacteaza echipa FirmeAmenajariGradini.ro pentru intrebari, colaborari sau inscrierea unei firme de amenajari gradini in director.",
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <BreadcrumbsJsonLd items={BREADCRUMBS} />

      <Contact
        breadcrumbs={BREADCRUMBS}
        hasEditorialHeading={Boolean(page)}
        editorial={page && <StaticPageContent page={page} withLayout={false} />}
      />
    </>
  );
};

export default index;
