import ListSearchJudete from "../common/ListSearchJudete";
import EditorialSection from "@/components/sanity/EditorialSection";
import CopyrightFooter from "../common/footer/CopyrightFooter";
import Footer from "../common/footer/Footer";
import GlobalHeroFilter from "../common/GlobalHeroFilter";
import Header from "../common/header/DefaultHeader";
import MobileMenu from "../common/header/MobileMenu";
import FilterTopBar from "../common/listing/FilterTopBar";
import GridListButton from "../common/listing/GridListButton";
import ShowFilter from "../common/listing/ShowFilter";
import SidebarListing3 from "../common/listing/SidebarListing3";
import PopupSignInUp from "../common/PopupSignInUp";
import BreadCrumb from "@/components/common/BreadCrumb";
// import FeaturedItem from "./JudetFirmaItem";
import HeroSlider from "./HeroSlider";
import Image from "next/image";
import CallToAction from "../common/CallToAction";
import SidebarListing from "../common/listing/SidebarListing";
import BreadCrumbBanner from "./BreadCrumbBanner";
import FirmaItem from "./FirmaItem";
import InternalLinksSection from "@/components/common/InternalLinksSection";
import SearchableCompanies from "@/components/listings/SearchableCompanies";

import { capitalizeFirstLetter } from "@/utils/strintText";

const index = async ({
  data,
  judet,
  params,
  breadcrumbs,
  h1Title,
  internalLinks = [],
  countySlug,
  landingRoutes = [],
}) => {
  const pageH1 =
    h1Title ||
    `Firme de amenajari gradini si spatii verzi in ${capitalizeFirstLetter(
      judet || ""
    )}`;
  return (
    <>
      {/* <!-- Main Header Nav --> */}
      <Header />

      {/* <!--  Mobile Menu --> */}
      <MobileMenu />

      {/* <!-- Modal --> */}
      {/* <PopupSignInUp /> */}

      {/* {<BreadCrumbBanner />} */}

      {/* <!-- 6th Home Design --> */}
      <section className="home-listing-slider hight-fx p0">
        <div className="container-fluid p0">
          <div className="row">
            <div className="col-lg-12">
              <div className="main-banner-wrapper">
                <div className="banner-style-one arrow-style-2">
                  <HeroSlider />
                </div>
              </div>
              {/* <!-- /.main-banner-wrapper --> */}
            </div>
          </div>
        </div>
        {/* End .container-fluid */}

        <div className="container home_iconbox_container listing-slider-style">
          <div className="row posr">
            <div className="col-lg-12">
              <div className="home_content listing slider_style pt30">
                <div className="home-text home6 text-center">
                  <BreadCrumb items={breadcrumbs} csName="color-white" />
                  <h1 className="fz40 color-white">{pageH1}</h1>
                  <p className="fz18 color-white">
                    Firme pregatite sa proiecteze, amenajeze si sa intretina
                    spatiul tau verde din{" "}
                    {capitalizeFirstLetter(judet || "")}.
                  </p>
                </div>
                {/* End home-text */}
                <ListSearchJudete
                  className="mt40"
                  localitati={data.localitati}
                  countySlug={countySlug || params?.id}
                  landingRoutes={landingRoutes}
                />
              </div>
            </div>
          </div>
        </div>
        {/* End container */}
      </section>

      {/* <!-- Listing Grid View --> */}
      <section className="our-listing bgc-primary pt-0 pb30-991 md-mt0 categorii-container-section">
        <div className="container">
          <div className="row pt30">
            <div className="col-md-12 col-lg-12">
              <SearchableCompanies judet={countySlug || params?.id}>
                <div className="row">
                  {data.firms.length ? (
                    <FirmaItem params={params} firme={data.firms} />
                  ) : (
                    <p>Momentan nu sunt firme listate pentru această selecție.</p>
                  )}
                </div>
              </SearchableCompanies>
            </div>
            {/* End  .col */}
            {/* <div className="col-md-4 col-lg-4">
              <div className="sidebar-listing-wrapper">
                <SidebarListing localitati={localitati} judet={judet} />
              </div>
            </div> */}
            {/* End  .col */}
          </div>
          {/* End .row */}
        </div>
      </section>

      <EditorialSection content={data.county.content} faq={data.county.faq}>
        {data.county.intro && (
          <>
            <h2>Amenajări de grădini în {judet}</h2>
            <p>{data.county.intro}</p>
          </>
        )}
      </EditorialSection>

      <InternalLinksSection title="Servicii în județ" links={internalLinks} />

      {/* <!-- Start Call to Action --> */}

      <CallToAction />

      {/* <!-- Our Footer --> */}
      <section className="footer_one">
        <div className="container">
          <div className="row">
            <Footer />
          </div>
        </div>
      </section>

      {/* <!-- Our Footer Bottom Area --> */}
      {/* <section className="footer_middle_area pt40 pb40">
        <div className="container">
          <CopyrightFooter />
        </div>
      </section> */}
    </>
  );
};

export default index;
