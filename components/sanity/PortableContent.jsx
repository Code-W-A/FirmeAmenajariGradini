import Image from "next/image";
import { urlFor } from "@/lib/sanity/image";

function textFromChildren(children = []) {
  return children.map((child) => child.text || "").join("");
}

function renderSpan(child, markDefs = []) {
  let content = child.text || "";
  const marks = child.marks || [];

  marks.forEach((mark) => {
    if (mark === "strong") content = <strong>{content}</strong>;
    if (mark === "em") content = <em>{content}</em>;
    const linkDef = markDefs.find((def) => def._key === mark && def.href);
    if (linkDef) {
      content = (
        <a href={linkDef.href} rel="noopener noreferrer">
          {content}
        </a>
      );
    }
  });

  return content;
}

function renderBlock(block) {
  const children = block.children || [];
  const content = children.map((child) => (
    <span key={child._key || child.text}>
      {renderSpan(child, block.markDefs)}
    </span>
  ));

  if (block.style === "h2") return <h2>{content}</h2>;
  if (block.style === "h3") return <h3>{content}</h3>;
  if (block.style === "blockquote") return <blockquote>{content}</blockquote>;

  const text = textFromChildren(children);
  if (!text.trim()) return null;
  return <p>{content}</p>;
}

function renderImage(block) {
  const src =
    block.finalUri ||
    block?.image?.asset?.url ||
    (block.image ? urlFor(block.image)?.width(900).height(560).url() : null);
  if (!src) return null;
  return (
    <figure className="my-4">
      <Image
        src={src}
        alt={block.alt || block.caption || "Imagine"}
        width={900}
        height={560}
        className="img-fluid w-100 cover"
      />
      {block.caption && <figcaption>{block.caption}</figcaption>}
    </figure>
  );
}

function groupBlocks(value) {
  const groups = [];
  for (const block of value) {
    const listType =
      block._type === "block" || !block._type ? block.listItem : null;
    const last = groups[groups.length - 1];
    if (listType && last?.listType === listType) {
      last.items.push(block);
    } else if (listType) {
      groups.push({ listType, key: block._key, items: [block] });
    } else {
      groups.push({ block, key: block._key });
    }
  }
  return groups;
}

function renderListItem(block) {
  const children = block.children || [];
  return (
    <li key={block._key}>
      {children.map((child) => (
        <span key={child._key || child.text}>
          {renderSpan(child, block.markDefs)}
        </span>
      ))}
    </li>
  );
}

export default function PortableContent({ value, className = "" }) {
  if (!Array.isArray(value) || value.length === 0) return null;

  return (
    <div className={`rich-text ${className}`}>
      {groupBlocks(value).map((group, index) => {
        const key = group.key || index;
        if (group.listType) {
          const List = group.listType === "number" ? "ol" : "ul";
          return <List key={key}>{group.items.map(renderListItem)}</List>;
        }
        const { block } = group;
        if (block._type === "imageWithAlt") {
          return <div key={key}>{renderImage(block)}</div>;
        }
        return <div key={key}>{renderBlock(block)}</div>;
      })}
    </div>
  );
}
