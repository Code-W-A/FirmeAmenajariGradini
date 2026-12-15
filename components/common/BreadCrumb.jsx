"use client";

import { formatPathname } from "@/utils/commonUtils";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Public pages pass `items` — the same array used for the BreadcrumbList
// JSON-LD — so the visible trail and the structured data always match.
// Without `items` (admin screens) it falls back to the URL-based trail.
const BreadCrumb = ({ items, csName = "" }) => {
  if (Array.isArray(items)) {
    if (items.length < 2) return null;
    return (
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <li
                key={item.path}
                className={`breadcrumb-item ${isLast ? `active ${csName}` : ""}`}
                aria-current={isLast ? "page" : undefined}
              >
                {isLast ? (
                  item.name
                ) : (
                  <Link href={item.path} className={csName}>
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    );
  }

  return <PathnameBreadCrumb csName={csName} />;
};

function PathnameBreadCrumb({ csName }) {
  const pathname = usePathname();
  const formattedPathname = formatPathname(pathname || "/");
  return (
    <ol className="breadcrumb">
      <li className="breadcrumb-item">
        <Link href="/" className={csName}>
          Acasă
        </Link>
      </li>
      <li className={`breadcrumb-item active ${csName}`} aria-current="page">
        {Array.isArray(formattedPathname)
          ? formattedPathname.join(" > ")
          : formattedPathname}
      </li>
    </ol>
  );
}

export default BreadCrumb;
