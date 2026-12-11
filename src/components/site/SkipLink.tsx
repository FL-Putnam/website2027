import { getLabels } from "@/lib/storyblok/labels";

export default async function SkipLink() {
  const labels = await getLabels();
  return (
    <a className="skip-link" href="#main">
      {labels.label_skip_link}
    </a>
  );
}
