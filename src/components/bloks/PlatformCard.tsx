import SbImage from "@/components/ui/SbImage";
import { resolveLink } from "@/lib/storyblok/links";
import type { PlatformCardContent } from "@/lib/storyblok/types";
import EmptyState from "./EmptyState";
import type { BlokProps } from "./types";

/** An external client platform (Client Login page). The whole card is the link. */
export default function PlatformCard({ block, editable }: BlokProps<PlatformCardContent>) {
  const link = resolveLink(block.url);
  const newTab = block.new_tab !== false;
  const body = (
    <>
      {block.logo && <SbImage asset={block.logo} sizes="200px" className="platform__logo" />}
      <span className="platform__name title-5">{block.name || <EmptyState label="Add the platform name" />}</span>
      {block.description && <span className="platform__description">{block.description}</span>}
      {!link && <EmptyState label="Add the login address" />}
    </>
  );
  if (!link) {
    return (
      <div className="card platform" {...editable}>
        {body}
      </div>
    );
  }
  return (
    <a
      className="card card--linked platform"
      href={link.href}
      {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      data-analytics="client-login"
      {...editable}
    >
      {body}
      {newTab && <span className="visually-hidden"> (opens in a new tab)</span>}
    </a>
  );
}
