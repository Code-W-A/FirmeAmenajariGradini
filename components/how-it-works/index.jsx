import Link from "next/link";
import SiteShell from "@/components/layout/SiteShell";
import BreadCrumb from "@/components/common/BreadCrumb";
import CallToAction from "@/components/common/CallToAction";
import PasiDeUrmat from "@/components/home-4/PasiDeUrmat";

// Fallback for /cum-functioneaza while the Sanity document is missing.
// Its own content (the 3 steps), not a copy of /despre-noi.
const HowItWorks = ({ breadcrumbs }) => {
  return (
    <SiteShell>
      <section className="pt30 pb30">
        <div className="container">
          <BreadCrumb items={breadcrumbs} />
          <h1 className="fz40">Cum functioneaza portalul</h1>
          <p className="fz18">
            Gasesti o firma de amenajari gradini in trei pasi, direct din{" "}
            <Link href="/amenajari-gradini">lista nationala de firme</Link> sau
            din pagina judetului tau.
          </p>
        </div>
        <div className="container-fluid pasi_urmat px-10">
          <div className="row">
            <PasiDeUrmat />
          </div>
        </div>
      </section>
      <CallToAction />
    </SiteShell>
  );
};

export default HowItWorks;
