import BreadCrumb from "../common/BreadCrumb";

const BreadCrumbBanner = ({ hasEditorialHeading, breadcrumbs }) => {
  const Heading = hasEditorialHeading ? "p" : "h1";
  return (
    <section className="inner_page_breadcrumb py-3">
      <div className="container">
        <div className="row">
          <div className="col-xl-6">
            <div className="breadcrumb_content">
              <BreadCrumb items={breadcrumbs} csName="color-white" />
              <Heading className="breadcrumb_title color-white">Înscrie-ți firma</Heading>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BreadCrumbBanner;
