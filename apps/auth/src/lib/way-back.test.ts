import { describe, expect, it } from "vitest";
import { SITES } from "@/lib/sites";
import { pageWith, queryInHash, wayBack } from "@/lib/way-back";

const HOME_URL = "https://uptonm.dev/";

describe("wayBack", () => {
  it.each(SITES.map(({ host, name }) => [host, name]))(
    "leads back to a page on %s",
    (host, name) => {
      const url = `https://${host}/some/page?tab=2#part`;
      const result = wayBack({ redirect_url: url });
      expect(result).toMatchObject({ url, isAsked: true });
      expect(result.site.name).toBe(name);
    },
  );

  it("leads to uptonm.dev when nobody asked for a page", () => {
    expect(wayBack({})).toMatchObject({ url: HOME_URL, isAsked: false });
  });

  it.each([
    ["another site", "https://evil.example/"],
    ["a subdomain that isn't on the list", "https://other.uptonm.dev/"],
    ["this site, which would go round in circles", "https://auth.uptonm.dev/"],
    ["a host that starts like ours", "https://uptonm.dev.evil.example/"],
    ["a host that ends like ours", "https://eviluptonm.dev/"],
    ["our host as a user name", "https://tools.uptonm.dev@evil.example/"],
    ["a user name on our host", "https://someone@tools.uptonm.dev/"],
    ["a password on our host", "https://:secret@tools.uptonm.dev/"],
    ["a port", "https://tools.uptonm.dev:8443/"],
    ["http", "http://tools.uptonm.dev/"],
    ["a script", "javascript:alert(1)//tools.uptonm.dev"],
    ["a data address", "data:text/html,https://tools.uptonm.dev/"],
    ["an address without a scheme", "//evil.example/"],
    ["an address without a scheme, on our host", "//tools.uptonm.dev/"],
    ["a backslash", "/\\evil.example/"],
    ["a backslash before the host", "https:\\\\evil.example/"],
    ["a dot after the host", "https://tools.uptonm.dev./"],
    ["a path", "/admin"],
    ["nothing", ""],
    ["no address", "tools"],
  ])("leads to uptonm.dev for %s", (_, wanted) => {
    expect(wayBack({ redirect_url: wanted })).toMatchObject({
      url: HOME_URL,
      isAsked: false,
    });
  });

  it("doesn't choose between two addresses", () => {
    const two = ["https://tools.uptonm.dev/", "https://evil.example/"];
    expect(wayBack({ redirect_url: two }).url).toBe(HOME_URL);
  });

  it("reads an address the way a browser does", () => {
    expect(wayBack({ redirect_url: "https:\\\\TOOLS.uptonm.dev\\a" })).toEqual(
      expect.objectContaining({ url: "https://tools.uptonm.dev/a" }),
    );
  });
});

describe("queryInHash", () => {
  const behind = (wanted: string) =>
    `#/?redirect_url=${encodeURIComponent(wanted)}`;

  it("finds the address that Clerk's scripts write there", () => {
    const url = "https://budget.uptonm.dev/some/page?a=1&b=2#part";
    expect(wayBack(queryInHash(behind(url)))).toMatchObject({
      url,
      isAsked: true,
    });
  });

  it("finds it among other things", () => {
    const hash = `#/?email_address=a%40b.example&${behind("https://tools.uptonm.dev/").slice(3)}`;
    expect(wayBack(queryInHash(hash)).url).toBe("https://tools.uptonm.dev/");
  });

  it.each([
    ["another site", behind("https://evil.example/")],
    ["a script", behind("javascript:alert(1)")],
    ["this site", behind("https://auth.uptonm.dev/")],
    [
      "our host as a user name",
      behind("https://tools.uptonm.dev@evil.example/"),
    ],
    [
      "two addresses",
      `${behind("https://tools.uptonm.dev/")}&redirect_url=https://evil.example/`,
    ],
    ["another name", "#/?after_sign_in_url=https://tools.uptonm.dev/"],
    ["an address without a name", "#https://tools.uptonm.dev/"],
    ["nothing in it", "#/?"],
    ["no question mark", "#/"],
    ["nothing", ""],
  ])("is as strict as the rest: %s", (_, hash) => {
    expect(wayBack(queryInHash(hash))).toMatchObject({
      url: HOME_URL,
      isAsked: false,
    });
  });
});

describe("pageWith", () => {
  it("keeps the way back", () => {
    const back = wayBack({ redirect_url: "https://tools.uptonm.dev/?a=1&b=2" });
    const page = new URL(pageWith("/google", back), "https://auth.uptonm.dev");
    expect(wayBack(Object.fromEntries(page.searchParams)).url).toBe(back.url);
  });

  it("leaves out what nobody asked for", () => {
    expect(pageWith("/", wayBack({}))).toBe("/");
    expect(pageWith("/", wayBack({}), "google")).toBe("/?problem=google");
  });
});
