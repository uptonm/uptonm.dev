import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { can } from "./permissions";

vi.mock("@clerk/nextjs/server", () => ({
  auth: {
    protect: vi.fn(async () => ({ userId: mockUserId, sessionClaims: {} })),
  },
}));

let mockUserId = "user_default";

const ADMIN_ID = "user_admin";
const OPERATOR_ID = "user_operator";

describe("resolveRole / requirePermission", () => {
  beforeEach(() => {
    vi.stubEnv("FLEET_ADMIN_USER_IDS", ADMIN_ID);
    vi.stubEnv("FLEET_OPERATOR_USER_IDS", OPERATOR_ID);
    mockUserId = ADMIN_ID;
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.clearAllMocks();
  });

  it("maps a configured admin user id to admin", async () => {
    const { resolveRole } = await import("./auth");
    mockUserId = ADMIN_ID;
    expect(await resolveRole()).toBe("admin");
  });

  it("gives an unlisted user no role", async () => {
    const { resolveRole } = await import("./auth");
    mockUserId = "user_stranger";
    expect(await resolveRole()).toBeUndefined();
  });

  it("maps a configured operator user id to operator", async () => {
    const { resolveRole } = await import("./auth");
    mockUserId = OPERATOR_ID;
    expect(await resolveRole()).toBe("operator");
  });

  it.each([undefined, "", " , "])(
    "refuses everyone when the settings are %o",
    async (setting) => {
      const { requirePermission, resolveRole } = await import("./auth");
      vi.stubEnv("FLEET_ADMIN_USER_IDS", setting);
      vi.stubEnv("FLEET_OPERATOR_USER_IDS", setting);
      expect(await resolveRole()).toBeUndefined();
      await expect(requirePermission("read")).rejects.toThrow("forbidden");
    },
  );

  it("denies rollback to a viewer via can()", () => {
    expect(can("viewer", "rollback")).toBe(false);
    expect(can("admin", "rollback")).toBe(true);
  });

  it("throws forbidden when an unlisted user requests rollback", async () => {
    const { requirePermission } = await import("./auth");
    mockUserId = "user_stranger";
    await expect(requirePermission("rollback")).rejects.toThrow("forbidden");
  });

  it("returns role and userId when permission is allowed", async () => {
    const { requirePermission } = await import("./auth");
    mockUserId = ADMIN_ID;
    const result = await requirePermission("rollback");
    expect(result).toEqual({ role: "admin", userId: ADMIN_ID });
  });

  it("flags rollback as requiring reauth", async () => {
    const { requiresReauth } = await import("./auth");
    expect(requiresReauth("rollback")).toBe(true);
    expect(requiresReauth("read")).toBe(false);
  });
});
