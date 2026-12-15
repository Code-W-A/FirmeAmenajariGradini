import { parseDateToISO } from "@/utils/timeUtils";

const formatter = new Intl.DateTimeFormat("ro-RO", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Europe/Bucharest",
});

export default function PostDate({ value }) {
  const iso = parseDateToISO(value);
  if (!iso) return null;
  return <time dateTime={iso}>{formatter.format(new Date(iso))}</time>;
}
