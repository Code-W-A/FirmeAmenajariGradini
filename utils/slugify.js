export const SLUG_MAX_LENGTH = 96;

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function slugify(str) {
  if (!str) return "";
  return String(str)
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, SLUG_MAX_LENGTH)
    .replace(/-+$/g, "");
}

// The form every URL segment built from a slug has: what slugify() returns.
export function isValidSlug(value) {
  return (
    typeof value === "string" &&
    value.length <= SLUG_MAX_LENGTH &&
    SLUG_PATTERN.test(value)
  );
}

export function slugifyFirma(firma) {
  if (!firma) return "";
  const base = [firma.siteName, firma.localitate].filter(Boolean).join(" ");
  return slugify(base);
}
