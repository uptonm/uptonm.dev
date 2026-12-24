import { describe, expect, it } from "vitest";
import { askedSite } from "@/lib/asked-site";

const TOOLS = "https://tools.uptonm.dev/api/mcp";

describe("askedSite", () => {
  it.each([
    ["alone", TOOLS],
    ["in capitals", "HTTPS://TOOLS.UPTONM.DEV/api/mcp"],
    ["before a stranger's site", [TOOLS, "https://evil.example/"]],
    ["behind a stranger's site", ["https://evil.example/", TOOLS]],
    ["behind another site of ours", ["https://budget.uptonm.dev/", TOOLS]],
    ["behind something that's no address", ["", "Agent Tools", TOOLS]],
  ])("names Agent Tools when an agent asks for it %s", (_, resource) => {
    expect(askedSite({ resource }).name).toBe("Agent Tools");
  });

  it.each([
    ["no site", undefined],
    ["another site", "https://tools.uptonm.dev.evil.example/api/mcp"],
    ["our host as a user name", "https://tools.uptonm.dev@evil.example/"],
    ["http", "http://tools.uptonm.dev/api/mcp"],
    ["no address", "Agent Tools"],
  ])(
    "names no other site of ours for an agent that asks for %s",
    (_, resource) => {
      expect(askedSite({ resource }).name).toBe("uptonm.dev");
    },
  );
});
