import Link from "next/link";
import Social from "./Social";
import SubscribeForm from "./SubscribeForm";
import LinkInstitutii from "./LinkInstitutii";
import Image from "next/image";
import Button from "../CommonButton";
import CautaFirmaInput from "../cauta-firma-input/CautaFirmaInput";
import CookieSettingsButton from "@/components/Cookies/CookieSettingsButton";

// Public contact address; the email line and button render only when it is set.
const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "";

const Footer = () => {
  return (
    <>
      <div className="col-sm-6 col-md-6 col-lg-5 col-xl-5 pr0 pl0">
        <div className="footer_about_widget">
          <Image
            src="/assets/categorii/amenajari-gradini-si-spatii-verzi.svg" // Calea relativă la directorul public
            alt=""
            width={50} // Specifică lățimea dorită
            height={50} // Specifică înălțimea dorită
          />
          <p>
            FirmeAmenajariGradini.ro este directorul national al firmelor de
            proiectare, amenajare si intretinere a gradinilor si spatiilor
            verzi. Cauta specialisti dupa judet si localitate si contacteaza-i
            direct.
          </p>
          {CONTACT_EMAIL && (
            <div className="mt20">
              <p className="fz20 txt-color-third">
                <i className="fa fa-envelope-o mr10"></i>
                <strong>Email</strong> -{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="email-class">
                  {CONTACT_EMAIL}
                </a>
              </p>
            </div>
          )}

          <div className="mt20">
            <p className="fz20 txt-color-third">
              Sau ne poti scrie pe email sau poti completa un formular de
              contact
            </p>
            <div className="d-flex flex-column flex-sm-row justify-content-start gap-3 w-100 mb-10 mt10">
              {CONTACT_EMAIL && (
                <Button
                  className="btnGeneralFooter"
                  style={{
                    minWidth: "calc(30% - 10px)",
                    maxWidth: "calc(60% - 10px)",
                  }}
                  navigare={`mailto:${CONTACT_EMAIL}`}
                >
                  <i className="fa fa-envelope mr7"></i> E-mail
                </Button>
              )}
              <Button
                className="btnSecondary btnGeneralFooter"
                style={{
                  minWidth: "calc(30% - 10px)",
                  maxWidth: "calc(60% - 10px)",
                }}
                navigare={"contact"}
              >
                <i className="fa fa-paper-plane mr7"></i> Contact
              </Button>
            </div>
          </div>
        </div>
      </div>
      {/* End .col */}

      <div className="col-sm-5 col-md-5 col-lg-3 col-xl-3">
        <div className="footer_qlink_widget">
          <h3>Info portal</h3>
          <ul className="list-unstyled">
            <li>
              <Link href="/despre-noi">Despre noi</Link>
            </li>
            <li>
              <Link href="/cum-functioneaza">Cum functioneaza?</Link>
            </li>
            <li>
              <Link href="/politica-cookie">Politica de cookie</Link>
            </li>
            <li>
              <CookieSettingsButton />
            </li>
            <li>
              <Link href="/politica-confidentialitate">
                Politica de confidentialitate
              </Link>
            </li>
            <li>
              <Link href="/">Acasa</Link>
            </li>
            <li>
              <Link href="/cauta">Cauta firma</Link>
            </li>
            <li>
              <Link href="/amenajari-gradini">
                Firme amenajari spatii verzi
              </Link>
            </li>
            <li>
              <Link href="/blog">Blog</Link>
            </li>

            <li>
              <Link href="/contact">Contact</Link>
            </li>
          </ul>
        </div>
      </div>
      {/* End .col */}

      <div className="col-sm-7 col-md-7 col-lg-4 col-xl-4">
        <div className="footer_qlink_widget">
          <h3>Caută și Contactează Firma Apropiată</h3>
          <p>
            Gaseste cea mai apropiata firma in functie de orasul in care te
            afli. Noteaza-l in caseta de cautare de mai jos si intra in contact.
          </p>
          <CautaFirmaInput />
        </div>
        <div className="copyright-widget mb25">
          <p>
            &copy; {new Date().getFullYear()} FirmeAmenajariGradini.ro. Toate
            drepturile rezervate.
          </p>
        </div>
      </div>
      {/* End .col */}

      {/* <div className="col-sm-12 col-md-12 col-lg-12 col-xl-12">
        <div className="footer_social_widget d-flex flex-column align-items-center text-center mt30">
          <ul className="mb30 list-unstyled">
            <Social />
          </ul>
          <LinkInstitutii />
        </div>
      </div> */}
    </>
  );
};

export default Footer;
