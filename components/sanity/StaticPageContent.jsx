import PortableContent from "./PortableContent";
import SiteShell from "@/components/layout/SiteShell";
import BreadCrumb from "@/components/common/BreadCrumb";

// `withLayout={false}` when the page component already renders header/footer
// (contact, inscrie-firma) and places this block inside its own frame.
export default function StaticPageContent({ page, withLayout = true, breadcrumbs }) {
  if (!page) return null;

  const content = (
    <section className="blog_post_container bgc-f7">
      <div className="container">
        <div className="row">
          <div className="col-lg-10 offset-lg-1">
            <div className="main_blog_post_content">
              {withLayout && <BreadCrumb items={breadcrumbs} />}
              <h1>{page.h1 || page.title}</h1>
              {page.intro && <p className="fz18">{page.intro}</p>}
              <PortableContent value={page.content} className="long-text" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  return withLayout ? <SiteShell>{content}</SiteShell> : content;
}
