/**
 * Initial terms for each vocabulary, seeded by `npm run storyblok:seed-terms`.
 * The script adds missing terms and never deletes or renames existing ones, so
 * administrators can keep maintaining the lists in Storyblok.
 *
 * Only the audience list is final (BUILD-SPEC: Taxonomy). The others are
 * placeholders until the client supplies them (BUILD-SPEC: Open questions,
 * DECISIONS 2.6). Values are the stable keys used in URLs and filters; names are
 * what visitors and editors see.
 */
export type Term = { name: string; value: string };

export const DATASOURCE_ENTRIES: Record<string, Term[]> = {
  audience: [
    { name: "Individuals, Families & Trustees (Private Clients)", value: "private-clients" },
    { name: "Investors & OCIOs", value: "investors-ocios" },
    { name: "Trust & Fiduciary Solutions", value: "trust-fiduciary-solutions" },
    { name: "Family Offices", value: "family-offices" },
    { name: "Alternative Investment Consulting", value: "alternative-investment-consulting" },
  ],
  // Placeholder: examples from the spec, to be confirmed by the client.
  "insight-category": [
    { name: "Market Outlook", value: "market-outlook" },
    { name: "Planning", value: "planning" },
    { name: "Tax", value: "tax" },
    { name: "Estate", value: "estate" },
    { name: "Investing", value: "investing" },
    { name: "Firm News", value: "firm-news" },
  ],
  // To be supplied by the client.
  topic: [],
  "content-format": [
    { name: "Article", value: "article" },
    { name: "Commentary", value: "commentary" },
    { name: "White Paper", value: "white-paper" },
    { name: "Video", value: "video" },
    { name: "Podcast", value: "podcast" },
    { name: "Webinar Replay", value: "webinar-replay" },
  ],
  // To be supplied by the client.
  service: [],
  // To be supplied by the client.
  "office-location": [],
};
