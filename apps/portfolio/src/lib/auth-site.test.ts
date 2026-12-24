import { afterEach, describe, expect, it, vi } from "vitest";

async function load(key: string) {
  vi.resetModules();
  vi.stubEnv("NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY", key);
  return import("./auth-site");
}

describe("where people sign in", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("is auth.uptonm.dev on the live site, and leads back to the dashboard", async () => {
    const { clerkOptions, dashboardSignIn } = await load("pk_live_x");

    const page = new URL(dashboardSignIn ?? "");
    expect(page.origin).toBe("https://auth.uptonm.dev");
    expect(page.searchParams.get("redirect_url")).toBe(
      "https://uptonm.dev/admin",
    );
    expect(clerkOptions).toEqual({ signInUrl: "https://auth.uptonm.dev/" });
  });

  it.each(["pk_test_x", ""])("is this site's own form with %o", async (key) => {
    const { clerkOptions, dashboardSignIn } = await load(key);

    expect(dashboardSignIn).toBeUndefined();
    expect(clerkOptions).toEqual({});
  });
});

describe("isFromAnotherSite", () => {
  afterEach(() => vi.unstubAllEnvs());

  it.each([
    ["made for this site", { azp: "https://uptonm.dev" }, false],
    ["made for the auth site", { azp: "https://auth.uptonm.dev" }, true],
    ["made for Agent Tools", { azp: "https://tools.uptonm.dev" }, true],
    ["that names no site", {}, false],
    ["with an empty site", { azp: "" }, false],
  ])("judges a session %s", async (_, session, refused) => {
    const { isFromAnotherSite } = await load("pk_live_x");
    expect(isFromAnotherSite(session)).toBe(refused);
  });

  it("lets previews use their own sessions", async () => {
    const { isFromAnotherSite } = await load("pk_test_x");
    expect(isFromAnotherSite({ azp: "https://preview.example.com" })).toBe(
      false,
    );
  });
});
