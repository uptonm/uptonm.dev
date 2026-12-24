"use client";

import { useAuth, useClerk } from "@clerk/nextjs";
import { useCallback, useEffect, useState } from "react";
import { rememberTrip } from "@/lib/trips";
import { pageWith, queryInHash, type WayBack, wayBack } from "@/lib/way-back";
import { SignedIn } from "./SignedIn";
import { SignInForm } from "./SignInForm";
import { Lead, Title } from "./Text";

/** Goes on to the site. Right after signing in, Clerk may add a detour to the address. */
export type Leave = (decorateUrl?: (url: string) => string) => void;

/** Lets somebody sign in, or takes them on when they already are. */
export function SignIn({
  back,
  problem,
  isProbablySignedIn,
}: {
  back: WayBack;
  problem: string | undefined;
  isProbablySignedIn: boolean;
}) {
  const { status } = useClerk();
  const { isLoaded, isSignedIn } = useAuth();
  const [isLeaving, setIsLeaving] = useState(false);

  const leave = useCallback<Leave>(
    (decorateUrl = (url: string) => url) => {
      setIsLeaving(true);
      rememberTrip(back.url);
      // Replaces this page, so that "back" doesn't lead here and on again.
      window.location.replace(decorateUrl(back.url));
    },
    [back.url],
  );

  // The server didn't see an address behind the `#`. With it in the usual place,
  // this page starts again and knows the site.
  useEffect(() => {
    if (back.isAsked) return;
    const inHash = wayBack(queryInHash(window.location.hash));
    if (inHash.isAsked) window.location.replace(pageWith("/", inHash));
  }, [back.isAsked]);

  const isFinding = !isLoaded && isProbablySignedIn && status !== "error";
  if (isLeaving || isFinding) {
    return (
      <div role="status">
        <Title>One moment</Title>
        <Lead>
          Taking you to <b>{back.site.name}</b>
        </Lead>
      </div>
    );
  }

  return isSignedIn ? (
    <SignedIn back={back} leave={leave} />
  ) : (
    <SignInForm back={back} leave={leave} problemAtGoogle={problem} />
  );
}
