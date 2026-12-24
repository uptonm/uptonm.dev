import type { Metadata } from "next";
import { FinishGoogle } from "@/components/FinishGoogle";
import { Frame } from "@/components/Frame";
import { type Query, wayBack } from "@/lib/way-back";

export const metadata: Metadata = { title: "Signing in" };

/** Google leads here when the sign-in isn't finished yet, or went wrong. */
export default async function GooglePage({
  searchParams,
}: {
  searchParams: Promise<Query>;
}) {
  const back = wayBack(await searchParams);
  return (
    <Frame site={back.site}>
      <FinishGoogle back={back} />
    </Frame>
  );
}
