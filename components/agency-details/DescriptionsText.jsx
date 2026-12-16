import PortableContent from "@/components/sanity/PortableContent";
import sanitize from "sanitize-html";

const ALLOWED_TAGS = [
  "p",
  "br",
  "ul",
  "ol",
  "li",
  "strong",
  "b",
  "em",
  "i",
  "u",
  "a",
  "h2",
  "h3",
  "blockquote",
];

function sanitizeHtml(value) {
  if (typeof value !== "string" || !value.trim()) return "";

  return sanitize(value, {
    allowedTags: ALLOWED_TAGS,
    allowedAttributes: { a: ["href", "title", "target", "rel"] },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    nonTextTags: [...sanitize.defaults.nonTextTags, "iframe", "object", "form"],
    transformTags: {
      a: (tagName, attributes) => ({
        tagName,
        attribs: {
          ...attributes,
          target: attributes.target || "_blank",
          rel: "nofollow noopener noreferrer",
        },
      }),
    },
  });
}

const DescriptionsText = ({ firma }) => {
  const firstHtml = sanitizeHtml(firma?.articleContentFirst);
  const secondHtml = sanitizeHtml(firma?.articleContentSecond);

  return (
    <>
      {Array.isArray(firma?.articleContentFirst) ? (
        <PortableContent value={firma.articleContentFirst} />
      ) : (
        firstHtml && <div dangerouslySetInnerHTML={{ __html: firstHtml }} />
      )}
      {secondHtml && <div dangerouslySetInnerHTML={{ __html: secondHtml }} />}
    </>
  );
};

export default DescriptionsText;
