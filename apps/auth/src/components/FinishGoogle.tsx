"use client";

import { useClerk, useSignIn } from "@clerk/nextjs";
import { useEffect, useRef } from "react";
import type { GoogleProblem } from "@/lib/problems";
import { pageWith, type WayBack } from "@/lib/way-back";
import { Lead, Title } from "./Text";

/** Longer than Clerk's script needs, even on a slow phone. */
const PATIENCE_MS = 15_000;

/**
 * Ends a sign-in with Google, and leads back to the sign-in page either way.
 * Clerk's own component for this isn't used, because it signs up an account
 * that it doesn't know.
 */
export function FinishGoogle({ back }: { back: WayBack }) {
  const clerk = useClerk();
  const { signIn } = useSignIn();
  const hasRun = useRef(false);

  useEffect(() => {
    const goBack = (problem?: GoogleProblem) =>
      window.location.replace(pageWith("/", back, problem));

    async function finish() {
      const session = signIn.existingSession?.sessionId;
      if (session) {
        await clerk.setActive({ session });
        return goBack();
      }
      if (signIn.status === "complete") {
        const { error } = await signIn.finalize();
        return goBack(error ? "google" : undefined);
      }
      const { error } = signIn.firstFactorVerification;
      const isUnknown =
        signIn.isTransferable || error?.code === "external_account_not_found";
      goBack(isUnknown ? "google-account" : "google");
    }

    if (clerk.loaded) {
      if (hasRun.current) return;
      hasRun.current = true;
      finish().catch(() => goBack("google"));
      return;
    }

    const timer = setTimeout(() => goBack("google"), PATIENCE_MS);
    return () => clearTimeout(timer);
  }, [back, clerk, clerk.loaded, signIn]);

  return (
    <div role="status">
      <Title>One moment</Title>
      <Lead>Finishing the sign-in with Google</Lead>
    </div>
  );
}
