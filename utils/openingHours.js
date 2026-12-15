const DAY_LABELS = {
  Monday: "Luni",
  Tuesday: "Marti",
  Wednesday: "Miercuri",
  Thursday: "Joi",
  Friday: "Vineri",
  Saturday: "Sambata",
  Sunday: "Duminica",
};

const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;

// Single source of truth for opening hours: the page and the JSON-LD both use
// this list, so the structured data never claims hours that are not visible.
export function validOpeningHours(openingHours) {
  if (!Array.isArray(openingHours)) return [];
  return openingHours.filter(
    (item) =>
      DAY_LABELS[item?.dayOfWeek] &&
      TIME_RE.test(item?.opens || "") &&
      TIME_RE.test(item?.closes || "")
  );
}

export function dayLabel(dayOfWeek) {
  return DAY_LABELS[dayOfWeek] || dayOfWeek;
}

export function priceRangeOf(firma) {
  const value = firma?.structuredData?.priceRange;
  return typeof value === "string" && value.trim() ? value.trim() : null;
}
