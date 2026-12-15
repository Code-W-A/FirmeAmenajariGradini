import Image from "next/image";
import FormularContact from "./FormularContact";
import { telHref, whatsappHref } from "@/utils/phone";

const FALLBACK_LOGO = "/assets/categorii/amenajari-gradini-si-spatii-verzi.svg";

const PropertyHeader = ({ firma }) => {
  const tel = telHref(firma?.telefonUnu);
  const whatsapp = whatsappHref(firma?.telefonUnu);

  return (
    <div className="feat_property list agency">
      <div className="details ">
        <div className="tc_content pt10 d-flex flex-column justify-content-center align-items-center">
          <Image
            width={100}
            height={100}
            className="logo1 img-fluid"
            src={firma?.logo?.finalUri || FALLBACK_LOGO}
            alt={firma?.logo?.alt || `${firma?.siteName || "Firma"} logo`}
            priority
          />
          <div className="d-flex flex-column justify-content-center align-items-center">
            <h1 className="m-0 fw-bold fz20">{firma?.siteName}</h1>
            {(firma?.categorie || firma?.localitate) && (
              <p className="m-0 fz14 txt-color-third">
                {firma?.categorie}
                {firma?.categorie && firma?.localitate ? " in " : ""}
                {firma?.localitate}
              </p>
            )}
          </div>
        </div>
      </div>

      {tel && (
        <a href={tel} className="details" style={{ cursor: "pointer" }}>
          <div className="tc_content">
            <p className="mb0 fw-bold fz20">Fa-ti programare!</p>
            <div className="d-flex justify-content-start align-items-center w-100">
              <span className="flaticon-smartphone-call"></span>
              <p className="m0">{firma?.telefonUnu}</p>
            </div>
          </div>
        </a>
      )}

      {whatsapp && (
        <a
          href={whatsapp}
          className="details"
          style={{ cursor: "pointer" }}
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className="tc_content">
            <p className="mb0 fw-bold fz20">Contactează-ne pe WhatsApp</p>
          </div>
        </a>
      )}

      <FormularContact />
    </div>
  );
};

export default PropertyHeader;
