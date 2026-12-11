CREATE TABLE "form_submissions" (
	"id" serial PRIMARY KEY NOT NULL,
	"form_type" text NOT NULL,
	"name" text,
	"email" text NOT NULL,
	"phone" text,
	"message" text,
	"fields" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"consent_given" boolean NOT NULL,
	"consent_text" text NOT NULL,
	"consent_at" timestamp with time zone NOT NULL,
	"source_path" text,
	"crm_status" text DEFAULT 'pending' NOT NULL,
	"crm_reference" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "migration_ledger" (
	"id" serial PRIMARY KEY NOT NULL,
	"wp_id" integer NOT NULL,
	"wp_type" text NOT NULL,
	"wp_url" text NOT NULL,
	"storyblok_story_id" text,
	"storyblok_full_slug" text,
	"decision" text,
	"status" text DEFAULT 'pending' NOT NULL,
	"content_hash" text,
	"error" text,
	"migrated_at" timestamp with time zone,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "redirects" (
	"id" serial PRIMARY KEY NOT NULL,
	"from_path" text NOT NULL,
	"to_path" text NOT NULL,
	"status_code" integer DEFAULT 301 NOT NULL,
	"source" text DEFAULT 'manual' NOT NULL,
	"note" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "form_submissions_created_at_idx" ON "form_submissions" USING btree ("created_at");--> statement-breakpoint
CREATE UNIQUE INDEX "migration_ledger_wp_idx" ON "migration_ledger" USING btree ("wp_type","wp_id");--> statement-breakpoint
CREATE UNIQUE INDEX "redirects_from_path_idx" ON "redirects" USING btree ("from_path");