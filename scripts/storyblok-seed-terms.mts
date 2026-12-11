/**
 * Seeds the vocabularies (datasource entries) from storyblok/datasource-entries.ts
 * into a Storyblok space, through the Management API.
 *
 * Adds missing datasources and terms; never deletes or renames anything, so
 * terms administrators added in Storyblok are kept. Safe to re-run.
 *
 *   STORYBLOK_TOKEN=<personal access token> STORYBLOK_SPACE_ID=<id> STORYBLOK_REGION=eu \
 *     npm run storyblok:seed-terms
 *
 * Add --dry-run to print what would change without changing anything.
 */
import { DATASOURCE_ENTRIES } from "../storyblok/datasource-entries.ts";
import { datasources } from "../storyblok/datasources.ts";

const MAPI_HOSTS: Record<string, string> = {
  eu: "https://mapi.storyblok.com",
  us: "https://api-us.storyblok.com",
  ca: "https://api-ca.storyblok.com",
  ap: "https://api-ap.storyblok.com",
  cn: "https://app.storyblokchina.cn",
};

const token = process.env.STORYBLOK_TOKEN;
const spaceId = process.env.STORYBLOK_SPACE_ID;
const region = process.env.STORYBLOK_REGION ?? "eu";
const dryRun = process.argv.includes("--dry-run");

if (!token || !spaceId || !MAPI_HOSTS[region]) {
  console.error("Set STORYBLOK_TOKEN (personal access token), STORYBLOK_SPACE_ID and STORYBLOK_REGION.");
  process.exit(1);
}

const base = `${MAPI_HOSTS[region]}/v1/spaces/${spaceId}`;

async function mapi<T>(path: string, init?: RequestInit, attempt = 1): Promise<T> {
  const response = await fetch(`${base}${path}`, {
    ...init,
    headers: { Authorization: token!, "Content-Type": "application/json", ...init?.headers },
  });
  if (response.status === 429 && attempt <= 5) {
    await new Promise((r) => setTimeout(r, 500 * 2 ** attempt));
    return mapi<T>(path, init, attempt + 1);
  }
  if (!response.ok) {
    throw new Error(`${init?.method ?? "GET"} ${path}: ${response.status} ${await response.text()}`);
  }
  return (await response.json()) as T;
}

interface Datasource {
  id: number;
  name: string;
  slug: string;
}
interface Entry {
  id: number;
  name: string;
  value: string;
}

const { datasources: existing } = await mapi<{ datasources: Datasource[] }>("/datasources?per_page=100");
let added = 0;

for (const definition of Object.values(datasources)) {
  let datasource = existing.find((d) => d.slug === definition.slug);
  if (!datasource) {
    console.log(`+ datasource ${definition.slug}`);
    if (dryRun) continue;
    ({ datasource } = await mapi<{ datasource: Datasource }>("/datasources", {
      method: "POST",
      body: JSON.stringify({ datasource: { name: definition.name, slug: definition.slug } }),
    }));
  }

  const { datasource_entries: entries } = await mapi<{ datasource_entries: Entry[] }>(
    `/datasource_entries?datasource_id=${datasource.id}&per_page=1000`,
  );
  const values = new Set(entries.map((e) => e.value));

  for (const term of DATASOURCE_ENTRIES[definition.slug] ?? []) {
    if (values.has(term.value)) continue;
    console.log(`+ ${definition.slug}: ${term.value} (${term.name})`);
    added++;
    if (dryRun) continue;
    await mapi("/datasource_entries", {
      method: "POST",
      body: JSON.stringify({ datasource_entry: { name: term.name, value: term.value, datasource_id: datasource.id } }),
    });
  }
}

console.log(dryRun ? `Dry run: ${added} term(s) would be added.` : `Done: ${added} term(s) added.`);
