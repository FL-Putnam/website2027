import { sql } from "drizzle-orm";
import {
  boolean,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
  uniqueIndex,
  index,
} from "drizzle-orm/pg-core";

/**
 * Application data only: Neon never holds editorial content
 * (docs/BUILD-SPEC.md, "Neon is for application data, not content").
 * Change this file, then run `npm run db:generate` to write a SQL migration.
 */

/** Contact and consultation form submissions, with the consent record. */
export const formSubmissions = pgTable(
  "form_submissions",
  {
    id: serial("id").primaryKey(),
    formType: text("form_type").notNull(),
    name: text("name"),
    email: text("email").notNull(),
    phone: text("phone"),
    message: text("message"),
    /** Any extra fields the form collects, as submitted. */
    fields: jsonb("fields").$type<Record<string, unknown>>().notNull().default(sql`'{}'::jsonb`),
    consentGiven: boolean("consent_given").notNull(),
    consentText: text("consent_text").notNull(),
    consentAt: timestamp("consent_at", { withTimezone: true }).notNull(),
    sourcePath: text("source_path"),
    crmStatus: text("crm_status").notNull().default("pending"),
    crmReference: text("crm_reference"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("form_submissions_created_at_idx").on(t.createdAt)],
);

/** 301/302 redirects (mostly from the WordPress migration), read by the proxy. */
export const redirects = pgTable(
  "redirects",
  {
    id: serial("id").primaryKey(),
    fromPath: text("from_path").notNull(),
    toPath: text("to_path").notNull(),
    statusCode: integer("status_code").notNull().default(301),
    source: text("source").notNull().default("manual"),
    note: text("note"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [uniqueIndex("redirects_from_path_idx").on(t.fromPath)],
);

/** Maps each migrated WordPress item to its Storyblok story. */
export const migrationLedger = pgTable(
  "migration_ledger",
  {
    id: serial("id").primaryKey(),
    wpId: integer("wp_id").notNull(),
    wpType: text("wp_type").notNull(),
    wpUrl: text("wp_url").notNull(),
    storyblokStoryId: text("storyblok_story_id"),
    storyblokFullSlug: text("storyblok_full_slug"),
    decision: text("decision"),
    status: text("status").notNull().default("pending"),
    contentHash: text("content_hash"),
    error: text("error"),
    migratedAt: timestamp("migrated_at", { withTimezone: true }),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [uniqueIndex("migration_ledger_wp_idx").on(t.wpType, t.wpId)],
);
