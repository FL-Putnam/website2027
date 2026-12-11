import RichText from "@/components/ui/RichText";
import SbImage from "@/components/ui/SbImage";
import SbLink from "@/components/ui/SbLink";
import { getLabels } from "@/lib/storyblok/labels";
import { resolveLink } from "@/lib/storyblok/links";
import type { TeamMemberContent } from "@/lib/storyblok/types";
import EmptyState from "./EmptyState";
import type { BlokProps } from "./types";

/** Team member profile. The final fields are to be confirmed (BUILD-SPEC: Open questions). */
export default async function TeamMember({ block, editable }: BlokProps<TeamMemberContent>) {
  const labels = await getLabels();
  return (
    <article className="page" {...editable}>
      <section className="section">
        <div className="container person">
          <div className="person__photo">
            {block.photo ? <SbImage asset={block.photo} sizes="(min-width: 960px) 360px, 100vw" className="rounded" /> : null}
          </div>
          <div className="person__text prose">
            <h1 className="title-2">{block.name || <EmptyState label="Add a name" />}</h1>
            {block.job_title && <p className="overline">{block.job_title}</p>}
            <RichText doc={block.bio} />
            <p>
              {block.email && <a href={`mailto:${block.email}`}>{block.email}</a>}
              {block.email && resolveLink(block.link) && " · "}
              {resolveLink(block.link) && <SbLink link={block.link}>{labels.label_linkedin}</SbLink>}
            </p>
          </div>
        </div>
      </section>
    </article>
  );
}
