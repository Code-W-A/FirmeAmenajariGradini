import Header from "@/components/common/header/DefaultHeader";
import MobileMenu from "@/components/common/header/MobileMenu";
import Footer from "@/components/common/footer/Footer";

// Standard public page frame: site navigation, main content, footer links.
export default function SiteShell({ children }) {
  return (
    <>
      <Header />
      <MobileMenu />
      <main className="site-shell-main">{children}</main>
      <section className="footer_one">
        <div className="container">
          <div className="row">
            <Footer />
          </div>
        </div>
      </section>
    </>
  );
}
