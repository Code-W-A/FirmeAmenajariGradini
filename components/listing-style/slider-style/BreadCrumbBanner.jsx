import BreadCrumb from "../../common/BreadCrumb";

const BreadCrumbBanner = ({ title, breadcrumbs }) => {
  return (
    <section className="inner_page_breadcrumb py-3">
      <div className="container">
        <div className="row">
          <div className="col-xl-6">
            <div className="breadcrumb_content">
              <BreadCrumb items={breadcrumbs} csName="color-white" />
              <h1 className="mt10 fz30 color-white text-upper-letters">{title}</h1>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BreadCrumbBanner;
