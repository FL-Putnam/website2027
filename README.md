# flputnam.com

New marketing site for F.L.Putnam: Next.js + Storyblok, hosted on Vercel, with Neon Postgres for application data.

- Build spec (source of truth): [`docs/BUILD-SPEC.md`](docs/BUILD-SPEC.md)
- Decisions and assumptions: [`docs/DECISIONS.md`](docs/DECISIONS.md)
- Accounts, keys and environment variables: [`docs/SETUP-PHASE-1.md`](docs/SETUP-PHASE-1.md)
- Pushing the content model to a Storyblok space: [`docs/SETUP-PHASE-2.md`](docs/SETUP-PHASE-2.md)

## Getting started

Requires Node.js 22.18 or later.

```bash
npm install
cp .env.example .env.local   # then fill in values (see docs/SETUP-PHASE-1.md)
npm run dev                  # https://localhost:3000
```

Without Storyblok tokens the site runs and shows a "Storyblok isn't connected" notice.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | HTTPS dev server (required by Storyblok's Visual Editor) |
| `npm run dev:http` | Plain HTTP dev server |
| `npm run build` / `npm start` | Production build / serve |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript (strict) |
| `npm test` | Unit tests (Vitest) |
| `npm run check:contrast` | WCAG 2.2 AA contrast check over design-token pairs |
| `npm run db:generate` | Generate a SQL migration from `src/db/schema.ts` |
| `npm run db:migrate` | Apply migrations to `DATABASE_URL_UNPOOLED` (Vercel does this automatically before each build) |
| `npm run schema:validate` | Check the Storyblok schema in `storyblok/` |
| `npm run schema:diff` / `schema:push` | Compare with / push to the space in `STORYBLOK_SPACE_ID` (needs `storyblok login`, see SETUP-PHASE-2) |
| `npm run storyblok:seed-terms` | Add missing datasource entries (needs `STORYBLOK_TOKEN`, a personal access token) |
| `npm run ci` | Everything CI runs, locally |

## How content gets to the page

1. Editors publish in Storyblok → Storyblok calls `POST /api/revalidate` (signed webhook).
2. The handler revalidates that story's cache tags; the next request re-fetches it.
3. Editors previewing in the Visual Editor go through `/api/draft`, which turns on Next.js Draft Mode: draft content, no caching, live updates as they type.
