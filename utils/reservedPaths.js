// The Studio and the old dashboard: pages for the site's team, not visitors.
const PRIVATE_SLUGS = [
  "studio",
  "dashboard",
  "signin",
  "mesaje",
  "setari",
  "inscrieri",
  "create-listing",
];
const PRIVATE_PREFIXES = ["adauga-", "lista-"];

const RESERVED_SLUGS = new Set([
  ...PRIVATE_SLUGS,
  "amenajari-gradini",
  "blog",
  "cauta",
  "contact",
  "cum-functioneaza",
  "despre-noi",
  "inscrie-firma",
  "politica-confidentialitate",
  "politica-cookie",
  "service",
  "terms",
  "judet",
  "firma",
  "firme-amenajari-gradini",
  "home-page",
  "404",
]);

const hasPrivatePrefix = (slug) =>
  PRIVATE_PREFIXES.some((prefix) => slug.startsWith(prefix));

export function isReservedSlug(slug) {
  const value = String(slug || "").trim().toLowerCase();
  if (!value) return false;
  if (RESERVED_SLUGS.has(value)) return true;
  return hasPrivatePrefix(value);
}

export function isPrivatePath(pathname) {
  const slug = String(pathname || "").split("/")[1] || "";
  return PRIVATE_SLUGS.includes(slug) || hasPrivatePrefix(slug);
}
