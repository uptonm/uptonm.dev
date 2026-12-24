import { HOME, SITES, type Site } from "@/lib/sites";
import type { Query } from "@/lib/way-back";

/** The one site where an agent can do things. */
export const AGENT_TOOLS = "tools.uptonm.dev";

const httpsHost = (address: string | undefined) => {
  if (!address || !URL.canParse(address)) return undefined;
  const { protocol, host } = new URL(address);
  return protocol === "https:" ? host : undefined;
};

/**
 * The site that an agent wants to use. It says so in `resource`, and Clerk
 * writes that into what the agent gets. An agent that names no site of ours
 * only gets to know who somebody is, and that's uptonm.dev.
 *
 * It may name several, and gets all of them. So Agent Tools comes first:
 * nobody may let an agent in there without reading it.
 */
export function askedSite({ resource }: Query): Site {
  const hosts = [resource].flat().map(httpsHost);
  const asked = SITES.filter(({ host }) => hosts.includes(host));
  return asked.find(({ host }) => host === AGENT_TOOLS) ?? asked[0] ?? HOME;
}
