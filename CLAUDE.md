@AGENTS.md

# flputnam.com

Marketing site for F.L.Putnam. **Source of truth: `docs/BUILD-SPEC.md`** (read it first). Assumptions and decisions: `docs/DECISIONS.md`. Work one phase at a time and stop for review at the end of each.

## Stack

- Next.js 16 (App Router, TypeScript strict, Server Components, Cache Components on), Node runtime
- Storyblok: `@storyblok/react` v8 (rendering, `StoryblokPreview` from `/rsc`) + `@storyblok/api-client` (fetching)
- Neon Postgres via Drizzle ORM (`drizzle-orm/neon-http`); application data only, never content
- Vercel hosting; GitHub Actions CI; Vitest unit tests

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | HTTPS dev server at https://localhost:3000 (Visual Editor needs HTTPS) |
| `npm run build` / `npm start` | Production build / serve |
| `npm run lint` · `npm run typecheck` · `npm test` | ESLint · tsc · Vitest |
| `npm run check:contrast` | WCAG contrast check over design-token pairs |
| `npm run db:generate` · `npm run db:migrate` | Write SQL migration from schema · apply it (Vercel runs it automatically before each build via `vercel-build`) |
| `npm run schema:validate` · `schema:diff` · `schema:push` | Storyblok schema in `storyblok/`: validate (CI) · compare with / push to a space (needs a personal access token; see docs/SETUP-PHASE-2.md) |
| `npm run ci` | Everything CI runs |

## Layout

```
src/app/[[...slug]]/page.tsx   catch-all: any Storyblok story by full_slug
src/app/api/draft/             enable (GET) / disable (POST) Draft Mode
src/app/api/revalidate/        Storyblok publish webhook → revalidateTag
storyblok/                     schema in code: blocks, fields, option lists, datasources (+ initial entries)
src/lib/storyblok/             client, cached fetch + tags, relations, component map (registry.tsx), preview actions
src/components/bloks/          one React component per Storyblok blok
src/components/site/ · ui/     header, footer, nav · shared pieces (Section, SbImage, SbLink, RichText)
src/styles/tokens.css          ALL design tokens; components never use raw hex or font sizes
src/db/                        Drizzle schema + client;  drizzle/ = committed SQL migrations
scripts/                       contrast check; later /scripts/migration (WordPress)
docs/                          BUILD-SPEC, DECISIONS, SETUP-PHASE-1/2, reference/
```

## Rules

- Every blok: defined in `storyblok/blocks/`, registered once in `src/lib/storyblok/registry.tsx` (a test checks both match), spreads `editable` on its root, renders an `EmptyState` when required fields are blank. Design choices come from fixed lists in `storyblok/options.ts`.
- New story references go in `RESOLVE_RELATIONS` (`relations.ts`); a test checks them against the schema.
- Small interface text goes in Site settings → Labels (`labels.ts`), not in components.
- Content reads go through `getStory`/list helpers in `fetch.ts` (`'use cache'` + `cacheTag`); new read types need a tag the webhook can revalidate.
- No hard-coded copy except what the spec lists as developer-owned. Never expose tokens to the client (`server-only`, no `NEXT_PUBLIC_` secrets).
- Ask before creating paid cloud resources, changing DNS, or deploying to production.
