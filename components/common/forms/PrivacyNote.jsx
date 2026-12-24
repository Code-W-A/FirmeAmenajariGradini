import Link from "next/link";

// Next to every public form: what the data is for, and the full policy.
const PrivacyNote = ({ children, className = "privacy-note" }) => (
  <p className={className}>
    {children} Detalii în{" "}
    <Link href="/politica-confidentialitate">
      Politica de confidențialitate
    </Link>
    .
  </p>
);

export default PrivacyNote;
