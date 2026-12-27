import Link from "next/link";
import Image from "next/image";
import { buildCompanyPath } from "@/utils/companyPath";

const FALLBACK_IMAGE = "/assets/categorii/amenajari-gradini-si-spatii-verzi.svg";

// Listing card. No "use client": rendered on the server in listings and in
// the browser for ?slug= search results. `heading` is the level of the company
// name: h2 right under the page title, h3 inside a section with its own title.
const CompanyCard = ({ firma, priority = false, heading: Heading = "h2" }) => {
  const image = firma?.imagini?.imgs?.[0];
  return (
    <div className="col-md-3 col-lg-3">
      <Link href={buildCompanyPath(firma) || "/amenajari-gradini"}>
        <div className="feat_property home7 style4">
          <div className="thumb">
            <Image
              width={342}
              height={220}
              className="img-whp w-100 h-100 cover"
              src={image?.finalUri || FALLBACK_IMAGE}
              alt={
                image?.alt ||
                [firma?.siteName, firma?.categorie, firma?.localitate]
                  .filter(Boolean)
                  .join(" - ") ||
                "Firma amenajari gradini"
              }
              preload={priority}
              fetchPriority={priority ? "high" : undefined}
            />
            <div className="thmb_cntnt">
              <ul className="tag mb0">
                <li className="list-inline-item">
                  <span className="color-white fz14">Promovat</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="details">
            <div className="tc_content p10">
              <Heading className="h3 fz20">{firma?.siteName}</Heading>
            </div>
            <div className="fp_footer p10">
              <ul className="fp_meta float-start mb0">
                <li>
                  <p>
                    <span className="flaticon-placeholder"></span>
                    {firma?.adresa}
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default CompanyCard;
