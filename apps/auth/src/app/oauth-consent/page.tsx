import type { Metadata } from "next";
import { Consent } from "@/components/Consent";
import { Frame } from "@/components/Frame";
import { Lead, Title } from "@/components/Text";
import { AGENT_TOOLS, askedSite } from "@/lib/asked-site";
import type { Query } from "@/lib/way-back";

export const metadata: Metadata = { title: "Let an agent in" };

/**
 * Clerk leads here when an agent wants to act for somebody. Nothing is allowed
 * without a press on a button of Clerk's.
 */
export default async function ConsentPage({
  searchParams,
}: {
  searchParams: Promise<Query>;
}) {
  const site = askedSite(await searchParams);
  return (
    <Frame site={site} isFull>
      <Title>Let an agent in?</Title>
      {site.host === AGENT_TOOLS ? (
        <Lead>
          It wants to use <b>{site.name}</b>. A new agent can look at everything
          there, and change nothing until you say so.
        </Lead>
      ) : (
        <Lead>
          It wants to know who you are on <b>{site.name}</b>.
        </Lead>
      )}
      <Consent />
    </Frame>
  );
}
