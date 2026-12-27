import SiteShell from "@/components/layout/SiteShell";
import BreadCrumbBlog from "./BreadCrumbBlog";
import Blog from "./Blog";
import RecentArticles from "./RecentArticles";

const index = ({ articole = [], breadcrumbs }) => {
  return (
    <SiteShell banner>
      {/* <!-- Main Blog Post Content --> */}
      <section className="blog_post_container bgc-f7">
        <div className="container">
          <div className="row">
            <div className="col-xl-6">
              <BreadCrumbBlog breadcrumbs={breadcrumbs} />
            </div>
          </div>
          {/* End .row */}

          <div className="row">
            <div className="col-lg-8 col-xl-8 order-2 order-md-1">
              <div className="main_blog_post_content">
                <Blog articole={articole} />
                {/* End blog item */}
              </div>
            </div>
            {/* End .col */}

            <div className="col-lg-4 col-xl-4 order-1 order-md-2">
              <RecentArticles articole={articole} />
            </div>
            {/* End Sidebar column */}
          </div>
          {/* End .row */}
        </div>
        {/* End .container */}
      </section>

    </SiteShell>
  );
};

export default index;
