import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Frame } from "@/components/Frame";
import { SignIn } from "@/components/SignIn";
import { textFromGoogle } from "@/lib/problems";
import { type Query, wayBack } from "@/lib/way-back";

type Props = { searchParams: Promise<Query> };

export async function generateMetadata({
  searchParams,
}: Props): Promise<Metadata> {
  const { site } = wayBack(await searchParams);
  return { title: `Sign in to ${site.name}` };
}

/**
 * Clerk leaves this cookie on all of uptonm.dev. It only helps to draw the
 * right thing first. Whether somebody is signed in is for Clerk to say.
 */
async function isProbablySignedIn(): Promise<boolean> {
  return (await cookies())
    .getAll()
    .some(({ name, value }) => /^__client_uat(_|$)/.test(name) && value > "0");
}

export default async function SignInPage({ searchParams }: Props) {
  const query = await searchParams;
  const back = wayBack(query);
  return (
    <Frame site={back.site}>
      <SignIn
        back={back}
        problem={textFromGoogle(query.problem)}
        isProbablySignedIn={await isProbablySignedIn()}
      />
    </Frame>
  );
}
