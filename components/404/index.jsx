import SiteShell from "@/components/layout/SiteShell";
import ErrorPageContent from "./ErrorPageContent";

const index = () => {
  return (
    <SiteShell banner>
      {/* <!-- Our Error Page --> */}
      <section className="our-error bgc-f7">
        <div className="container">
          <div className="row">
            <div className="col-lg-10 offset-lg-1 text-center">
              <ErrorPageContent />
            </div>
          </div>
        </div>
      </section>

    </SiteShell>
  );
};

export default index;
