import Link from "next/link";
import SiteShell from "@/components/layout/SiteShell";
import BreadCrumb from "@/components/common/BreadCrumb";

export default function LegalPageFallback({ title, breadcrumbs }) {
  return (
    <SiteShell>
      <div className="container py-5">
        <BreadCrumb items={breadcrumbs} />
        <h1>{title}</h1>
        <p>Documentul este momentan indisponibil.</p>
        <Link href="/contact">Contactează-ne pentru informații</Link>
      </div>
    </SiteShell>
  );
}
