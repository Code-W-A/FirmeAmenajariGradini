// Search behind /api/firme. Free text matches regardless of case and
// diacritics ("brasov" finds "Brașov"); every word must appear somewhere in
// the company's name, services, location or description.

function normalize(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
}

function searchableText(company) {
  return normalize(
    [
      company.siteName,
      company.categorie,
      company.localitate,
      company.judet,
      company.adresa,
      company.metaTitle,
      company.metaDescription,
      company.shortDescription,
      // The description is HTML: match its text, not its markup.
      String(company.articleContentFirst || "").replace(/<[^>]*>/g, " "),
    ]
      .filter(Boolean)
      .join(" ")
  );
}

export function searchCompanies(companies, { q = "", localitate = "", categorie = "" } = {}) {
  const terms = normalize(q).split(/\s+/).filter(Boolean);

  return (companies || []).filter((company) => {
    if (localitate && company.localitateSlug !== localitate) return false;
    if (
      categorie &&
      company.categorieSlug !== categorie &&
      !(company.serviciiSlugs || []).includes(categorie)
    ) {
      return false;
    }
    if (!terms.length) return true;
    const text = searchableText(company);
    return terms.every((term) => text.includes(term));
  });
}
