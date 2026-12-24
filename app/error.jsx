"use client";

import Link from "next/link";
import Header from "@/components/common/header/DefaultHeader";
import MobileMenu from "@/components/common/header/MobileMenu";
import Button from "@/components/common/CommonButton";

// Shown in place of a page that failed. Every page downloads this code, so it
// stays small: no footer and no picture.
export default function ErrorPage() {
  return (
    <>
      <Header />
      <MobileMenu />
      <main className="site-shell-main our-error text-center">
        <div className="container">
          <h1>Ceva nu a mers bine</h1>
          <p className="mt20 mb30">
            Pagina nu a putut fi afișată. Încearcă din nou peste câteva momente.
          </p>
          {/* A full reload also recovers when a new version of the site has
              replaced the files this page was using. */}
          <Button
            type="button"
            className="btnSecondary"
            onClick={() => window.location.reload()}
          >
            Încearcă din nou
          </Button>
          <p className="mt10">
            <Link href="/">Mergi la prima pagină</Link>
          </p>
        </div>
      </main>
    </>
  );
}
