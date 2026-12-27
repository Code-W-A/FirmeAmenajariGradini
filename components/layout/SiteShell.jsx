import DefaultHeader from "@/components/common/header/DefaultHeader";
import MobileMenu from "@/components/common/header/MobileMenu";
import Footer from "@/components/common/footer/Footer";

// The frame of every public page: site navigation, main content, footer links.
// `banner`: the page opens with its own banner, which already leaves room for
// the fixed header.
export default function SiteShell({
  children,
  header = <DefaultHeader />,
  banner = false,
}) {
  return (
    <>
      {header}
      <MobileMenu />
      <main className={banner ? undefined : "site-shell-main"}>{children}</main>
      <footer className="footer_one">
        <div className="container">
          <div className="row">
            <Footer />
          </div>
        </div>
      </footer>
    </>
  );
}
