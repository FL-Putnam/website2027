import { describe, expect, it } from "vitest";
import { videoEmbedUrl } from "./video";

describe("videoEmbedUrl", () => {
  it.each([
    ["https://www.youtube.com/watch?v=dQw4w9WgXcQ", "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ"],
    ["https://youtu.be/dQw4w9WgXcQ?t=10", "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ"],
    ["https://www.youtube.com/shorts/dQw4w9WgXcQ", "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ"],
    ["https://vimeo.com/123456789", "https://player.vimeo.com/video/123456789?dnt=1"],
    ["https://vimeo.com/123456789/abcdef12", "https://player.vimeo.com/video/123456789?h=abcdef12&dnt=1"],
  ])("embeds %s", (input, expected) => {
    expect(videoEmbedUrl(input)).toBe(expected);
  });

  it.each(["", "not a url", "https://example.com/video", "javascript:alert(1)", "https://youtube.com/watch?v=<x>"])(
    "rejects %s",
    (input) => {
      expect(videoEmbedUrl(input)).toBeNull();
    },
  );
});
