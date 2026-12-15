// Field rules of the public forms: the API routes validate with them and the
// form components set the same limits as input attributes, so a person never
// meets a rule in the server that the browser did not check first.

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const isEmail = (value) => EMAIL.test(value);

export const isPhone = (value) => {
  const digits = value.replace(/\D/g, "").length;
  return /^\+?[\d\s().-]+$/.test(value) && digits >= 6 && digits <= 15;
};

// isPhone as an input pattern. Browsers compile it with the `v` flag, which
// requires the escapes inside the character classes.
export const PHONE_PATTERN = String.raw`\+?(?:[\s\(\)\.\-]*[0-9]){6,15}[\s\(\)\.\-]*`;
export const PHONE_HINT = "Introdu un număr de telefon valid, de exemplu 0722 123 456.";

export const MESAJ_FIELDS = {
  name: { label: "Nume", min: 2, max: 100 },
  phone: { label: "Telefon", min: 6, max: 25, check: isPhone },
  email: { label: "Email", min: 5, max: 254, check: isEmail },
  message: { label: "Mesaj", min: 10, max: 3000 },
};

export const CERERE_FIELDS = {
  judet: { label: "Județ", min: 2, max: 60 },
  localitate: { label: "Localitate", min: 2, max: 80 },
  nume: { label: "Nume", min: 2, max: 100 },
  numeFirma: { label: "Nume firmă", min: 2, max: 150 },
  telefon: { label: "Telefon", min: 6, max: 25, check: isPhone },
  email: { label: "Email", min: 5, max: 254, check: isEmail },
  descriereFirma: { label: "Descrie firma", min: 10, max: 3000 },
};

// Props for an input that follows `rule`.
export const lengthProps = (rule) => ({ minLength: rule.min, maxLength: rule.max });
