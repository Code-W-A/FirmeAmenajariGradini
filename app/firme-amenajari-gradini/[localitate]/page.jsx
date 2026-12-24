import { notFound, permanentRedirect } from "next/navigation";
import { getCityBySlug, getLandingPageRoutes } from "@/lib/sanity/queries";
import { findLandingPath } from "@/utils/searchDestination";

export const revalidate = 60;

// /firme-amenajari-gradini/{localitate} is the parent segment of company URLs
// but not a page of its own: send it where those companies' breadcrumbs
// point, the city's landing page, else its county page.
export default async function LocalitateRedirect(props) {
  const params = await props.params;
  const city = await getCityBySlug(params.localitate);
  if (!city) notFound();

  const landingRoutes = await getLandingPageRoutes();
  permanentRedirect(
    findLandingPath(landingRoutes, { citySlug: city.slug }) ||
      (city.countySlug ? `/judet/${city.countySlug}` : "/amenajari-gradini")
  );
}
