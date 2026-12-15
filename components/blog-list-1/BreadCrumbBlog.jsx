import BreadCrumb from "../common/BreadCrumb";

const BreadCrumbBlog = ({ breadcrumbs }) => {
  return (
    <div className="breadcrumb_content style2">
      <BreadCrumb items={breadcrumbs} />
      <h1 className="breadcrumb_title">Blog</h1>
    </div>
  );
};

export default BreadCrumbBlog;
