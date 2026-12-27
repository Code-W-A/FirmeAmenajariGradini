import SiteShell from "@/components/layout/SiteShell";
import CallToAction from "../common/CallToAction";
import BreadCrumbBanner from "./BreadCrumbBanner";
import OurMission from "./OurMission";

const index = ({ breadcrumbs }) => {
  return (
    <SiteShell banner>
      {/* <!-- Inner Page Breadcrumb --> */}
      <BreadCrumbBanner breadcrumbs={breadcrumbs} />

      {/* <!-- About Text Content --> */}
      <section className="about-section pt-0">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 offset-lg-3">
              <div className="main-title text-center">
                <h1 className="mt0 fz40">Despre platforma</h1>
              </div>
            </div>
          </div>
          {/* End .row */}

          <div className="row">
            <OurMission />
          </div>
          {/* End .row */}
        </div>
      </section>

      {/* <!-- Start Call to Action --> */}
      <CallToAction className={"pt40 bgc-white"} />

    </SiteShell>
  );
};

export default index;
