import { NextRequest } from "next/server";
import {
  getRedirectUrl,
  getRewrittenUrl,
  isRewrite,
  unstable_doesMiddlewareMatch,
} from "next/experimental/testing/server";
import { afterEach, describe, expect, it, vi } from "vitest";

import { config, proxy } from "@/proxy";

import nextConfig from "../next.config";

const KEY = "a-long-secret-preview-key";
const request = (path: string, cookie?: string) =>
  new NextRequest(`https://la-beaute.co.uk${path}`, cookie ? { headers: { cookie } } : undefined);

describe("proxy (coming-soon mode)", () => {
  afterEach(() => vi.unstubAllEnvs());

  /** The site is live; coming-soon mode only comes back with COMING_SOON=on. */
  const comingSoonOn = () => vi.stubEnv("COMING_SOON", "on");

  it.each([
    "/_next/static/chunks/app.js",
    "/images/banners/x.webp",
    "/icons/favicon.ico",
    "/videos/hero/hero-wide-1080p-v2.mp4",
    "/favicon.ico",
    "/manifest.webmanifest",
  ])("never runs for assets such as %s", (url) => {
    expect(unstable_doesMiddlewareMatch({ config, nextConfig, url })).toBe(false);
  });

  it.each(["/", "/about", "/services/prenatal"])("runs for pages such as %s", (url) => {
    expect(unstable_doesMiddlewareMatch({ config, nextConfig, url })).toBe(true);
  });

  it.each(["/", "/about", "/services/hydrafacial"])(
    "serves the live site at %s, because the site has launched",
    (path) => {
      const response = proxy(request(path));

      expect(isRewrite(response)).toBe(false);
      expect(getRedirectUrl(response)).toBeNull();
    },
  );

  it("shows the coming-soon page at the home address", () => {
    comingSoonOn();

    const response = proxy(request("/"));

    expect(isRewrite(response)).toBe(true);
    expect(getRewrittenUrl(response)).toBe("https://la-beaute.co.uk/coming-soon");
  });

  it("sends every other page to the home address", () => {
    comingSoonOn();

    expect(getRedirectUrl(proxy(request("/services/hydrafacial")))).toBe(
      "https://la-beaute.co.uk/",
    );
  });

  it("starts a preview with the key: sets a private cookie and drops the key from the address", () => {
    comingSoonOn();
    vi.stubEnv("PREVIEW_KEY", KEY);

    const response = proxy(request(`/about?preview=${KEY}`));

    expect(getRedirectUrl(response)).toBe("https://la-beaute.co.uk/about");
    const cookie = response.headers.get("set-cookie") ?? "";
    expect(cookie).toContain("la_beaute_preview=");
    expect(cookie.toLowerCase()).toContain("httponly");
    expect(cookie.toLowerCase()).toContain("samesite=lax");
  });

  it("lets a previewing browser see the real pages", () => {
    comingSoonOn();
    vi.stubEnv("PREVIEW_KEY", KEY);

    const response = proxy(request("/about", `la_beaute_preview=${KEY}`));
    expect(isRewrite(response)).toBe(false);
    expect(getRedirectUrl(response)).toBeNull();
  });

  it("ends the preview with preview=off", () => {
    comingSoonOn();
    vi.stubEnv("PREVIEW_KEY", KEY);

    const response = proxy(request("/?preview=off", `la_beaute_preview=${KEY}`));
    expect(getRedirectUrl(response)).toBe("https://la-beaute.co.uk/");
    expect(response.headers.get("set-cookie")).toMatch(
      /la_beaute_preview=;|Max-Age=0|Expires=Thu, 01 Jan 1970/i,
    );
  });
});
