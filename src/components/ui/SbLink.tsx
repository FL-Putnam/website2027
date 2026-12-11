import Link from "next/link";
import { linkProps, resolveLink, type MultilinkValue } from "@/lib/storyblok/links";

/**
 * A link from a Storyblok link field. Internal links use next/link; external
 * ones open as the editor chose. Renders the children without a link when the
 * field is empty.
 */
export default function SbLink({
  link,
  className,
  children,
  ...rest
}: {
  link: MultilinkValue | null | undefined;
  className?: string;
  children: React.ReactNode;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const resolved = resolveLink(link);
  if (!resolved) {
    // No link set: keep the element (and any Visual Editor attributes) without a link.
    return (
      <span className={className} {...(rest as React.HTMLAttributes<HTMLSpanElement>)}>
        {children}
      </span>
    );
  }
  const props = linkProps(resolved);
  if (!resolved.external && !resolved.newTab) {
    return (
      <Link href={props.href} className={className} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a {...props} className={className} {...rest}>
      {children}
      {resolved.newTab && <span className="visually-hidden"> (opens in a new tab)</span>}
    </a>
  );
}
