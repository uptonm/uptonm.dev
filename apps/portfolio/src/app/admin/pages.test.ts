import { readdirSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/admin", () => ({
  requireAdmin: async () => {
    throw new Error("refused");
  },
}));

const pages = readdirSync(import.meta.dirname, {
  encoding: "utf8",
  recursive: true,
}).filter((path) => path.endsWith("page.tsx"));

// The layout isn't enough: a page can render without it.
describe("every admin page checks who is asking", () => {
  it("finds the pages", () => {
    expect(pages.length).toBeGreaterThanOrEqual(6);
  });

  it.each(pages)("%s", async (path) => {
    const { default: page } = await import(`${import.meta.dirname}/${path}`);
    const params = Promise.resolve({ appId: "budget" });
    await expect(async () => page({ params })).rejects.toThrow("refused");
  });
});
