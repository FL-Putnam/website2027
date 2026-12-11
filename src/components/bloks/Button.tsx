import ButtonLink from "@/components/ui/ButtonLink";
import type { ButtonContent } from "@/lib/storyblok/types";
import type { BlokProps } from "./types";

export default function Button({ block, editable }: BlokProps<ButtonContent>) {
  return <ButtonLink block={block} editable={editable} />;
}
