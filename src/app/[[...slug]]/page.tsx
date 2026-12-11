import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StoryblokPreview } from "@storyblok/react/rsc";
import SetupNotice from "@/components/SetupNotice";
import { renderStoryContent } from "@/lib/storyblok/actions";
import { getRoutableSlugs, getStory, RESOLVE_RELATIONS } from "@/lib/storyblok/fetch";
import { isRoutableSlug, segmentsToSlug, slugToSegments } from "@/lib/storyblok/paths";
import { StoryblokBlock } from "@/lib/storyblok/registry";

/**
 * Catch-all route: renders any routable Storyblok story by its full_slug.
 * Published stories are prerendered at build time; stories published later are
 * rendered on first request and cached until the publish webhook revalidates them.
 */
export async function generateStaticParams() {
  const slugs = await getRoutableSlugs();
  return slugs.map((slug) => ({ slug: slugToSegments(slug) }));
}

async function load(params: PageProps<"/[[...slug]]">["params"]) {
  const { slug } = await params;
  const fullSlug = segmentsToSlug(slug);
  if (!isRoutableSlug(fullSlug)) notFound();
  return getStory(fullSlug);
}

export async function generateMetadata({ params }: PageProps<"/[[...slug]]">): Promise<Metadata> {
  const result = await load(params);
  if (result.status !== "ok") return {};
  // Phase 2 replaces this with the SEO fields from the content model.
  return {
    title: result.story.name,
    robots: result.draft ? { index: false, follow: false } : undefined,
  };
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
        bridgeOptions={RESOLVE_RELATIONS.length ? { resolveRelations: RESOLVE_RELATIONS } : undefined}
      />
    );
  }

  return <StoryblokBlock block={story.content} />;
}
