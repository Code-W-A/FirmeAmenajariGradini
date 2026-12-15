import Link from "next/link";

// Sidebar built from the real Sanity articles (newest first).
const RecentArticles = ({ articole = [], limit = 5 }) => {
  const items = articole.filter((item) => item?.slug && item?.siteName).slice(0, limit);
  if (items.length === 0) return null;

  return (
    <div className="blog-sidebar_widgets">
      <div className="sidebar_feature_listing">
        <h2 className="title fz20">Articole recente</h2>
        <ul className="list-unstyled mb0">
          {items.map((item) => (
            <li key={item._id || item.slug} className="mb15">
              <Link href={`/blog/${item.slug}`}>{item.siteName}</Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default RecentArticles;
