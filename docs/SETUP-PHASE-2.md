# Phase 2 setup: pushing the content model to a Storyblok space

The content model (blocks, folders, datasources) is defined in code in `storyblok/` and checked in CI (`npm run schema:validate`). This page covers getting it into a Storyblok space and creating the first stories. Decisions behind it: `docs/DECISIONS.md`, Phase 2.

Nothing here should be pasted into chat or committed.

## What's needed

| Item | Where to get it | Notes |
| --- | --- | --- |
| Storyblok **personal access token** | app.storyblok.com → My account → Personal access tokens | Scopes: blocks (components) and block folders, datasources, **datasource entries** (read and write each), space (read). Short expiry; delete it afterwards. Storyblok expects it in the `Authorization` header **without** a `Bearer` prefix. Gives the CLI Management API access to your spaces. Keep it in your shell or password manager only: never in `.env.local` files that get shared, never in Vercel or GitHub. |
| Space ID and region | Storyblok → Settings → Space | Same values as `STORYBLOK_SPACE_ID` / `STORYBLOK_REGION`. |

## 1. Push the schema

In a terminal at the repo root:

```bash
export STORYBLOK_SPACE_ID=123456          # the space to push to
export STORYBLOK_REGION=eu                # eu, us, ap, ca or cn
npx storyblok login --token "<personal access token>" --region "$STORYBLOK_REGION"
```

Then preview, and apply:

```bash
npm run schema:diff                       # what would change
npm run schema:push -- --dry-run          # same, from the push command
npm run schema:push                       # create or update blocks, folders and datasources
```

The push never deletes anything in the space unless you add `--delete`. If it detects a renamed field it asks; answer per field, or see `npx storyblok schema push --help` for `--rename` and migration options.

## 2. Seed the vocabularies

Datasource *definitions* are part of the schema; their *entries* (audiences, categories, …) are content. Add the initial ones from `storyblok/datasource-entries.ts`:

```bash
export STORYBLOK_TOKEN="<personal access token>"   # same token, for the Management API
npm run storyblok:seed-terms -- --dry-run
npm run storyblok:seed-terms
```

It only adds missing entries; it never edits or deletes what editors have changed.

## 3. Create the first stories

1. **Folders**: `heroes`, `settings`, `who-we-serve`, `insights`, `media-events`, `team` (content type defaults: `hero`, `site_settings`, `audience_page`, `article`, `media_event`, `team_member`).
2. **Site settings**: a `Site settings` story with slug `site` in `settings` (full slug `settings/site`). Fill in the header menu, footer, disclosures, default SEO and Labels tabs, then publish. The header and footer on every page come from this story.
3. **Home**: a hero story in `heroes/` (layout *Split with collage* matches the homepage draft), then the `home` story at the root (content type `page`) with that hero selected and an audience card row in its body. Its Config → Real path stays `/` (Phase 1). The demo Home story from a new space uses starter blocks; rebuild it with these blocks (DECISIONS 2.10).
4. Every block shows a dashed note in the Visual Editor until its required fields are filled in; those notes never appear on the live site.

## 4. Webhook

On top of the Phase 1 webhook triggers (story published, unpublished, deleted, moved), also tick **Datasource entry saved**, so vocabulary changes show without waiting for the hourly refresh.

## Verify Phase 2

1. `npm run schema:diff` reports no differences after the push.
2. Open the Site settings story in the Visual Editor: editing a menu item updates the header live.
3. Add each block type to a test page: it shows its empty-state note, becomes clickable (outline in the editor), and renders once filled in.
