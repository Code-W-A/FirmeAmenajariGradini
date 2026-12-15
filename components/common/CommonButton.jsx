import Link from "next/link";

// Navigation targets are always resolved from the site root, so "cauta"
// becomes "/cauta" on every page (never "/judet/cluj/cauta").
function toHref(target) {
  const value = String(target || "").trim();
  if (/^(mailto:|tel:|https?:\/\/)/i.test(value)) return value;
  return value.startsWith("/") ? value : `/${value}`;
}

const Button = ({
  children,
  onClick,
  className = "",
  navigare,
  type = "submit",
  ...props
}) => {
  const classes = `btn btnGeneral ${className}`;

  if (navigare) {
    const href = toHref(navigare);
    const linkClasses = `${classes} d-inline-flex align-items-center justify-content-center`;
    if (href.startsWith("/")) {
      return (
        <Link href={href} className={linkClasses} {...props}>
          {children}
        </Link>
      );
    }
    return (
      <a href={href} className={linkClasses} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} {...props}>
      {children}
    </button>
  );
};

export default Button;
