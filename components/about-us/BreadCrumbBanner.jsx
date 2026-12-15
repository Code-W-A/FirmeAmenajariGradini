import BreadCrumb from "../common/BreadCrumb";

const BreadCrumbBanner = ({ breadcrumbs }) => {
  return (
    <section className="inner_page_breadcrumb py-3">
      <div className="container">
        <div className="row">
          <div className="col-xl-6">
            <div className="breadcrumb_content">
              <BreadCrumb items={breadcrumbs} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BreadCrumbBanner;
