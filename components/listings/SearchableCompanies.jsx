import { Suspense } from "react";
import CompanySearchResults from "./CompanySearchResults";

// The Suspense fallback is the full server-rendered list, so the static HTML
// (what crawlers get) always contains every company card.
export default function SearchableCompanies({ judet, children }) {
  return (
    <Suspense fallback={children}>
      <CompanySearchResults judet={judet}>{children}</CompanySearchResults>
    </Suspense>
  );
}
