import { draftMode } from "next/headers";
import { redirect } from "next/navigation";

/** Leaves Draft Mode. POST, so link prefetching can't trigger it. */
export async function POST() {
  const draft = await draftMode();
  draft.disable();
  redirect("/");
}
