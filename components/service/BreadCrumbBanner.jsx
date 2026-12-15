import BreadCrumb from "../common/BreadCrumb";

const BreadCrumbBanner = ({ breadcrumbs }) => {
  return (
    <section className="inner_page_breadcrumb">
      <div className="container">
        <div className="row">
          <div className="col-xl-6">
            <div className="breadcrumb_content">
              <BreadCrumb items={breadcrumbs} />
              <h1 className="breadcrumb_title">Servicii de amenajare a grădinilor</h1>
            </div>
          </div>
          {/* End .col */}
        </div>
      </div>
    </section>
  );
};

export default BreadCrumbBanner;
