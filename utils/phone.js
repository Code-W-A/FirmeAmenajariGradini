// Normalizeaza un numar romanesc in format international (40XXXXXXXXX), fara "+".
export function phoneDigits(phone) {
  if (!phone) return null;
  let digits = String(phone).replace(/\D/g, "");
  if (digits.startsWith("0040")) digits = digits.slice(2);
  else if (digits.startsWith("0")) digits = `4${digits}`;
  else if (digits.length === 9) digits = `40${digits}`;
  return digits.length >= 10 ? digits : null;
}

export const telHref = (phone) => {
  const digits = phoneDigits(phone);
  return digits ? `tel:+${digits}` : null;
};

export const whatsappHref = (phone) => {
  const digits = phoneDigits(phone);
  return digits ? `https://wa.me/${digits}` : null;
};
