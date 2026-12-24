const ShareLinks = ({ url, title }) => {
  const links = [
    {
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      icon: "fa-facebook",
      label: "Distribuie pe Facebook",
    },
    {
      href: `https://wa.me/?text=${encodeURIComponent([title, url].filter(Boolean).join(" – "))}`,
      icon: "fa-whatsapp",
      label: "Distribuie pe WhatsApp",
    },
  ];

  return (
    <>
      {links.map(({ href, icon, label }) => (
        <li className="list-inline-item ml-sm-0 ml10" key={icon}>
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
            <i className={`fa ${icon} fz40 p-1`}></i>
          </a>
        </li>
      ))}
    </>
  );
};

export default ShareLinks;
