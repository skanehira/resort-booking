import { describe, it, expect } from "vitest";
import { extractShortcode } from "../src/instagram.js";

describe("extractShortcode", () => {
  it("returns shortcode when valid post URL is provided", () => {
    const url = "https://www.instagram.com/p/DPQGvYhkalz/";
    expect(extractShortcode(url)).toBe("DPQGvYhkalz");
  });

  it("returns shortcode when reel URL is provided", () => {
    const url = "https://www.instagram.com/reel/ABC123xyz/";
    expect(extractShortcode(url)).toBe("ABC123xyz");
  });

  it("returns shortcode when URL has query parameters", () => {
    const url = "https://www.instagram.com/p/DPQGvYhkalz/?img_index=1";
    expect(extractShortcode(url)).toBe("DPQGvYhkalz");
  });

  it("throws error when invalid URL is provided", () => {
    const url = "https://www.google.com/";
    expect(() => extractShortcode(url)).toThrow("Invalid Instagram URL");
  });

  it("returns shortcode when URL without trailing slash is provided", () => {
    const url = "https://www.instagram.com/p/DPQGvYhkalz";
    expect(extractShortcode(url)).toBe("DPQGvYhkalz");
  });
});
