import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { draftMode } from "next/headers";
import { StoryblokPreview } from "@storyblok/react/rsc";
import SetupNotice from "@/components/SetupNotice";
import { renderStoryContent } from "@/lib/storyblok/actions";
import { getRoutableSlugs, getSiteSettings, getStory, RESOLVE_RELATIONS } from "@/lib/storyblok/fetch";
import { isRoutableSlug, segmentsToSlug, slugToSegments } from "@/lib/storyblok/paths";
import { StoryblokBlock } from "@/lib/storyblok/registry";
import { storyMetadata } from "@/lib/storyblok/seo";

/**
 * Catch-all route: renders any routable Storyblok story by its full_slug.
 * Published stories are prerendered at build time; stories published later are
 * rendered on first request and cached until the publish webhook revalidates them.
 *
 * Heroes and Site settings are never pages on the live site, but in Draft Mode
 * they open on their own so editors can edit them in the Visual Editor.
 */
export async function generateStaticParams() {
  const slugs = await getRoutableSlugs();
  return slugs.map((slug) => ({ slug: slugToSegments(slug) }));
}

async function load(params: PageProps<"/[[...slug]]">["params"]) {
  const { slug } = await params;
  const fullSlug = segmentsToSlug(slug);
  if (!isRoutableSlug(fullSlug) && !(await draftMode()).isEnabled) notFound();
  return getStory(fullSlug);
}

export async function generateMetadata({ params }: PageProps<"/[[...slug]]">): Promise<Metadata> {
  const result = await load(params);
  if (result.status !== "ok") return {};
  const settings = await getSiteSettings();
  return storyMetadata(result.story, settings, result.draft);
}

export default async function CatchAllPage({ params }: PageProps<"/[[...slug]]">) {
  const result = await load(params);

  if (result.status === "unconfigured") return <SetupNotice />;
  if (result.status === "not-found") notFound();

  const { story } = result;

  if (result.draft) {
    return (
      <StoryblokPreview
        story={story}
        renderContent={renderStoryContent}
        bridgeOptions={{ resolveRelations: [...RESOLVE_RELATIONS] }}
      />
    );
  }

  return <StoryblokBlock block={story.content} />;
}
