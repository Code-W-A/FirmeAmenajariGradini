import { canonicalUrl } from "@/utils/siteUrl";
import { DEFAULT_OG_IMAGE } from "@/utils/seoDefaults";
import { pageTitle } from "@/utils/seoTitle";
import { companyListPath } from "@/utils/companyList";
import {
  NationalListing,
  loadNationalListing,
} from "@/components/listings/NationalListing";

// ?slug= searches are filtered in the browser (SearchableCompanies), so this
// page never reads searchParams and stays static/ISR. Search URLs canonicalize
// to /amenajari-gradini.
export const metadata = {
  title: pageTitle("Firme de proiectare, amenajare si intretinere spatii verzi"),
  description:
    "Cauti un partener de incredere pentru gradina ta rezidentiala sau comerciala? Vezi firmele de amenajari spatii verzi din toata Romania.",
  openGraph: {
    title: "Firme de proiectare, amenajare si intretinere spatii verzi",
    description:
      "Cauti un partener de incredere pentru gradina ta rezidentiala sau comerciala? Vezi firmele de amenajari spatii verzi din toata Romania.",
    url: canonicalUrl("/amenajari-gradini"),
    images: [DEFAULT_OG_IMAGE],
  },
  alternates: {
    canonical: canonicalUrl("/amenajari-gradini"),
  },
};


export const revalidate = 60;

const index = async () => {
  const data = await loadNationalListing({ page: 1 });

  return (
    <NationalListing
      data={data}
      page={1}
      path={companyListPath(1)}
    />
  );
};

export default index;
