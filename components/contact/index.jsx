import SiteShell from "@/components/layout/SiteShell";
import Image from "next/image";
import CallToAction from "../common/CallToAction";
import BreadCrumbBanner from "./BreadCrumbBanner";
import SidebarListings from "../agency-details/SidebarListings";

const index = ({ hasEditorialHeading, editorial = null, breadcrumbs }) => {
  return (
    <SiteShell banner>
      {/* <!-- Inner Page Breadcrumb --> */}
      <BreadCrumbBanner
        hasEditorialHeading={hasEditorialHeading}
        breadcrumbs={breadcrumbs}
      />

      {editorial}

      {/* <!-- Our Contact --> */}
      <section className="our-contact pb0 bgc-f7">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-xl-12 p0">
              <SidebarListings />
            </div>
            {/* End .col */}
          </div>
          {/* End .row */}
        </div>
        {/* End .container */}
      </section>

      {/* <!-- Start Call to Action --> */}

      <CallToAction className={"pt-20 pt-sm-120"} />

    </SiteShell>
  );
};

export default index;
