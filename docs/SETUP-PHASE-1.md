# Phase 1 setup: accounts, keys and where they go

Everything code-side for Phase 1 is in the repo. To meet the acceptance criteria (a page edited in Storyblok's Visual Editor updates live on the HTTPS dev server **and** on a Vercel preview, with CI passing), these accounts need connecting. Nothing here should be pasted into chat or committed.

## What's needed

| # | Item | Where to get it | Cost note |
| --- | --- | --- | --- |
| 1 | GitHub repo | `FL-Putnam/website2027` (done) | — |
| 2 | Storyblok **staging** space | app.storyblok.com → New space | Plan tier decides roles, workflows and number of spaces (open question) |
| 3 | Storyblok **production** space | Same; can wait until Phase 2 | As above |
| 4 | Vercel project linked to the GitHub repo | vercel.com → Add New → Project → import `FL-Putnam/website2027` | Team/Pro plan is likely needed for a commercial site; **confirm before creating** |
| 5 | Neon project, connected via the Neon integration in Vercel | Vercel → Storage / Marketplace → Neon | Free tier works for Phase 1; **confirm before upgrading** |

## Environment variables

| Variable | Local `.env.local` | Vercel Production | Vercel Preview (and staging) | Secret? |
| --- | --- | --- | --- | --- |
| `STORYBLOK_SPACE_ID` | staging space | production space | staging space | No |
| `STORYBLOK_REGION` | e.g. `eu` / `us` | same | same | No |
| `STORYBLOK_PUBLIC_TOKEN` | staging, *Public* token | production, *Public* | staging, *Public* | Yes |
| `STORYBLOK_PREVIEW_TOKEN` | staging, *Preview* token | production, *Preview* | staging, *Preview* | Yes |
| `STORYBLOK_PREVIEW_SECRET` | any random string | random string | random string | Yes |
| `STORYBLOK_WEBHOOK_SECRET` | optional | production webhook secret | staging webhook secret | Yes |
| `DATABASE_URL` / `DATABASE_URL_UNPOOLED` | a Neon dev branch | set by the Neon integration | set by the Neon integration (one branch per preview) | Yes |

GitHub Actions needs **no** secrets: CI builds without them.

## Storyblok settings (each space)

1. **Settings → Visual Editor → Location (default environment):**
   - Local: `https://localhost:3000/api/draft?slug=`
   - Add preview environments for the Vercel preview/staging URL: `https://<preview-host>/api/draft?slug=`
2. **Content → Home story → Config → Real path:** `/` (makes the Visual Editor open the homepage at the site root).
3. **Settings → Webhooks → New webhook:** endpoint `https://<host>/api/revalidate`, triggers *Story published, unpublished, deleted, moved*, and a **secret** (copy it into `STORYBLOK_WEBHOOK_SECRET`).

## Verify Phase 1

1. `cp .env.example .env.local`, fill in the staging values, then `npm install` and `npm run dev`.
2. Open https://localhost:3000 once and accept the self-signed certificate warning (the Visual Editor iframe can't do that for you).
3. In Storyblok, open the Home story. The page loads in the editor with a "Preview" banner; type in a teaser headline and see it change before saving.
4. Push a branch and open a PR: CI runs; Vercel posts a preview URL. Set that URL as a Visual Editor preview environment and repeat step 3.
5. Publish the story and reload the public (non-preview) URL: the change shows on the next request.
6. Database: every Vercel build applies `drizzle/0000_init.sql` (and later migrations) automatically; locally, `npm run db:migrate` does the same against `.env.local`.
