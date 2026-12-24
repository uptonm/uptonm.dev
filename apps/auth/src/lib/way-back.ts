import { HOME, SITES, type Site } from "@/lib/sites";

export type Query = Record<string, string | string[] | undefined>;

export type WayBack = {
  site: Site;
  /** Where to go once somebody is signed in. */
  url: string;
  /** False when nobody asked for a page, or for one that isn't ours. */
  isAsked: boolean;
};

/**
 * The page that somebody wanted when they had to sign in first. Anyone can
 * make a link to this site with any address in it, so only an https address on
 * one of our own hosts counts. Everything else leads to uptonm.dev.
 */
export function wayBack({ redirect_url: wanted }: Query): WayBack {
  const nowhere = { site: HOME, url: `https://${HOME.host}/`, isAsked: false };
  if (typeof wanted !== "string" || !URL.canParse(wanted)) return nowhere;

  const url = new URL(wanted);
  // `host` includes a port, so an unusual port is never on the list.
  const site = SITES.find(({ host }) => host === url.host);
  const isPlain =
    url.protocol === "https:" && url.username === "" && url.password === "";

  return site && isPlain ? { site, url: url.href, isAsked: true } : nowhere;
}

/**
 * What Clerk's scripts write behind the `#`, as in `/#/?redirect_url=…`, when
 * a site leads here from the browser. Browsers never send that part to a
 * server, so only the page itself can read it.
 */
export function queryInHash(hash: string): Query {
  const start = hash.indexOf("?");
  if (start === -1) return {};
  const wanted = new URLSearchParams(hash.slice(start)).getAll("redirect_url");
  return { redirect_url: wanted.length > 1 ? wanted : wanted[0] };
}

/** A page of this site that still knows the way back. */
export function pageWith(
  path: "/" | "/google",
  { url, isAsked }: Pick<WayBack, "url" | "isAsked">,
  problem?: string,
): string {
  const query = new URLSearchParams();
  if (isAsked) query.set("redirect_url", url);
  if (problem) query.set("problem", problem);
  return query.size > 0 ? `${path}?${query}` : path;
}
