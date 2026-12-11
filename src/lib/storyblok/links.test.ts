import { describe, expect, it } from "vitest";
import { linkProps, resolveLink } from "./links";

describe("resolveLink", () => {
  it("maps story links to site paths", () => {
    expect(resolveLink({ linktype: "story", cached_url: "who-we-serve/family-offices" })).toEqual({
      href: "/who-we-serve/family-offices",
      newTab: false,
      external: false,
    });
    expect(resolveLink({ linktype: "story", cached_url: "home" })?.href).toBe("/");
  });

  it("keeps anchors on story links", () => {
    expect(resolveLink({ linktype: "story", cached_url: "about", anchor: "team" })?.href).toBe("/about#team");
  });

  it("prefers the resolved story's current slug", () => {
    expect(resolveLink({ linktype: "story", cached_url: "old", story: { full_slug: "new" } })?.href).toBe("/new");
  });

  it("adds https to bare external URLs and keeps new-tab choice", () => {
    expect(resolveLink({ linktype: "url", url: "schwab.com", target: "_blank" })).toEqual({
      href: "https://schwab.com",
      newTab: true,
      external: true,
    });
  });

  it("handles email and asset links", () => {
    expect(resolveLink({ linktype: "email", email: "info@example.com" })?.href).toBe("mailto:info@example.com");
    expect(resolveLink({ linktype: "asset", url: "https://a.storyblok.com/f/1/x.pdf" })?.newTab).toBe(true);
  });

  it("returns null for empty fields", () => {
    expect(resolveLink(null)).toBeNull();
    expect(resolveLink({ linktype: "url", url: "" })).toBeNull();
    expect(resolveLink({ linktype: "story", cached_url: "" })).toBeNull();
  });

  it("adds rel noopener for new tabs", () => {
    expect(linkProps({ href: "https://x.com", newTab: true, external: true })).toEqual({
      href: "https://x.com",
      target: "_blank",
      rel: "noopener noreferrer",
    });
  });
});
