import SiteShell from "@/components/layout/SiteShell";
import CallToAction from "../common/CallToAction";
import BreadCrumbBanner from "./BreadCrumbBanner";
import SingleService from "./SingleService";

const index = ({ breadcrumbs }) => {
  return (
    <SiteShell banner>
      {/* <!-- Inner Page Breadcrumb --> */}
      <BreadCrumbBanner breadcrumbs={breadcrumbs} />

      {/* <!-- Service Section Area --> */}
      <section className="our-service pb30">
        <div className="container">
          <div className="row">
            <SingleService />
          </div>
        </div>
      </section>

      {/* <!-- Start Call to Action --> */}
      <section className="start-partners bgc-thm pt50 pb50">
        <div className="container">
          <CallToAction />
        </div>
      </section>
    </SiteShell>
  );
};

export default index;
