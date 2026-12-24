import { afterEach, describe, expect, it, vi } from "vitest";
import { requireAdmin } from "./admin";

let azp: string | undefined;

vi.mock("@clerk/nextjs/server", () => ({
  auth: {
    protect: async () => ({ userId: "user_mike", sessionClaims: { azp } }),
  },
}));

const NOT_FOUND = "NEXT_HTTP_ERROR_FALLBACK;404";

describe("requireAdmin", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
    azp = undefined;
  });

  it("lets a listed admin in", async () => {
    vi.stubEnv("FLEET_ADMIN_USER_IDS", "user_other, user_mike");
    await expect(requireAdmin()).resolves.toBeUndefined();
  });

  it.each([undefined, "", "user_other", "user_mike2"])(
    "refuses when the admins are %o",
    async (admins) => {
      vi.stubEnv("FLEET_ADMIN_USER_IDS", admins);
      await expect(requireAdmin()).rejects.toThrow(NOT_FOUND);
    },
  );

  it("refuses an operator", async () => {
    vi.stubEnv("FLEET_OPERATOR_USER_IDS", "user_mike");
    await expect(requireAdmin()).rejects.toThrow(NOT_FOUND);
  });

  it.each([
    [undefined, true],
    ["https://uptonm.dev", true],
    ["https://auth.uptonm.dev", true],
    ["https://tools.uptonm.dev", false],
  ])("on the live site, with a session for %s", async (site, letIn) => {
    azp = site;
    vi.stubEnv("FLEET_ADMIN_USER_IDS", "user_mike");
    vi.stubEnv("NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY", "pk_live_x");
    vi.resetModules();
    const check = (await import("./admin")).requireAdmin();
    if (letIn) await expect(check).resolves.toBeUndefined();
    else await expect(check).rejects.toThrow(NOT_FOUND);
  });
});
