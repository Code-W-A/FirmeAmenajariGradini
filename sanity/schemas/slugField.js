import { isValidSlug, slugify, SLUG_MAX_LENGTH } from "../../utils/slugify";

const SLUG_FORMAT_MESSAGE =
  "Slug invalid: doar litere mici fara diacritice, cifre si cratime (ex: gradini-verzi-cluj). Apasa Generate pentru varianta corecta.";

// "Generate" in the Studio produces exactly the form the site builds URLs from.
export function slugOptions(source) {
  return { source, maxLength: SLUG_MAX_LENGTH, slugify: (input) => slugify(input) };
}

// Slugs are URL segments: any other form leads to links that resolve to 404.
// `extraCheck(current)` returns true or an error message.
export function slugValidation(extraCheck) {
  return (Rule) =>
    Rule.required().custom((value) => {
      const current = value?.current;
      if (!current) return true;
      if (!isValidSlug(current)) return SLUG_FORMAT_MESSAGE;
      return extraCheck ? extraCheck(current) : true;
    });
}
