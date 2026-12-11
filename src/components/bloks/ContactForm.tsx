import RichText, { isRichTextEmpty } from "@/components/ui/RichText";
import Section from "@/components/ui/Section";
import { getTerms } from "@/lib/storyblok/fetch";
import type { ContactFormContent } from "@/lib/storyblok/types";
import EmptyState from "./EmptyState";
import { inEditor, type BlokProps } from "./types";

/**
 * The contact form. All wording comes from the CMS; which fields exist and are
 * required is developer-owned (BUILD-SPEC: Visual editing). Sending to Neon and
 * the CRM is built in Phase 3; until then the form can't be submitted.
 */
export default async function ContactForm({ block, editable }: BlokProps<ContactFormContent>) {
  const audiences = block.audience_label ? await getTerms("audience") : [];
  const id = (name: string) => `contact-${block._uid}-${name}`;
  const missing = [
    isRichTextEmpty(block.consent_text) && "consent statement",
    !block.success_message && "message after sending",
    !block.error_message && "message if sending fails",
  ].filter(Boolean);

  return (
    <Section block={block} editable={editable}>
      <div className="contact-form prose">
        {block.heading && <h2 className="title-3">{block.heading}</h2>}
        {block.intro && <p className="intro">{block.intro}</p>}
        {inEditor(editable) && (
          <p>
            <EmptyState
              label={
                missing.length
                  ? `Fill in the ${missing.join(", ")}. Sending is connected in Phase 3.`
                  : "Preview only: sending is connected in Phase 3."
              }
            />
          </p>
        )}
        <form className="form" aria-describedby={block.required_note ? id("note") : undefined}>
          {block.required_note && (
            <p id={id("note")} className="form__note">
              {block.required_note}
            </p>
          )}
          <div className="form__field">
            <label htmlFor={id("name")}>{block.name_label || "Name"}</label>
            <input id={id("name")} name="name" type="text" autoComplete="name" required />
          </div>
          <div className="form__field">
            <label htmlFor={id("email")}>{block.email_label || "Email"}</label>
            <input id={id("email")} name="email" type="email" autoComplete="email" required />
          </div>
          <div className="form__field">
            <label htmlFor={id("phone")}>{block.phone_label || "Phone (optional)"}</label>
            <input
              id={id("phone")}
              name="phone"
              type="tel"
              autoComplete="tel"
              aria-describedby={block.phone_help ? id("phone-help") : undefined}
            />
            {block.phone_help && (
              <p id={id("phone-help")} className="form__help">
                {block.phone_help}
              </p>
            )}
          </div>
          {block.audience_label && (
            <div className="form__field">
              <label htmlFor={id("audience")}>{block.audience_label}</label>
              <select id={id("audience")} name="audience" defaultValue="">
                <option value="" />
                {audiences.map((term) => (
                  <option key={term.value} value={term.value}>
                    {term.name}
                  </option>
                ))}
              </select>
            </div>
          )}
          <div className="form__field">
            <label htmlFor={id("message")}>{block.message_label || "Message"}</label>
            <textarea
              id={id("message")}
              name="message"
              rows={6}
              required
              aria-describedby={block.message_help ? id("message-help") : undefined}
            />
            {block.message_help && (
              <p id={id("message-help")} className="form__help">
                {block.message_help}
              </p>
            )}
          </div>
          <div className="form__field form__field--checkbox">
            <input id={id("consent")} name="consent" type="checkbox" required />
            <label htmlFor={id("consent")}>
              <RichText doc={block.consent_text} />
            </label>
          </div>
          <button type="submit" className="button button--primary" disabled>
            {block.submit_label || "Send"}
          </button>
        </form>
      </div>
    </Section>
  );
}
