import Link from "next/link";
import { MDXRemote, type MDXRemoteProps } from "next-mdx-remote/rsc";
import { isValidElement, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { slugify as transliterate } from "transliteration";

// Elements are styled by the .prose rules in theme.css; these overrides only
// add heading anchors and route links correctly.

function slugify(text: string): string {
  return transliterate(text.replace(/&/g, " and "), {
    lowercase: true,
    separator: "-",
  }).replace(/-{2,}/g, "-");
}

/** Plain text of a heading, so headings with inline code or emphasis still get an id. */
function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children);
  return "";
}

function createHeading(Tag: "h1" | "h2" | "h3" | "h4" | "h5" | "h6") {
  const Heading = ({ children, ...props }: ComponentPropsWithoutRef<"h2">) => (
    <Tag id={slugify(textOf(children))} {...props}>
      {children}
    </Tag>
  );
  Heading.displayName = Tag;
  return Heading;
}

function MdxLink({ href = "", children, ...props }: ComponentPropsWithoutRef<"a">) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} {...props}>
        {children}
      </Link>
    );
  }
  if (href.startsWith("#")) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
}

function MdxImage({ alt = "", ...props }: ComponentPropsWithoutRef<"img">) {
  return <img alt={alt} loading="lazy" {...props} />;
}

const components = {
  h1: createHeading("h1"),
  h2: createHeading("h2"),
  h3: createHeading("h3"),
  h4: createHeading("h4"),
  h5: createHeading("h5"),
  h6: createHeading("h6"),
  a: MdxLink,
  img: MdxImage,
};

export function CustomMDX(props: MDXRemoteProps) {
  return (
    <MDXRemote
      options={{ blockJS: false }}
      {...props}
      components={{ ...components, ...(props.components ?? {}) }}
    />
  );
}
