"use client";

import { useClerk, useUser } from "@clerk/nextjs";
import { useEffect, useState } from "react";
import { cameStraightBack, forgetTrip } from "@/lib/trips";
import { pageWith, type WayBack } from "@/lib/way-back";
import { Button } from "./Button";
import type { Leave } from "./SignIn";
import { Lead, Problem, Title } from "./Text";

/** Goes on to the site that asked. Stays when none did, or when that doesn't work. */
export function SignedIn({ back, leave }: { back: WayBack; leave: Leave }) {
  const { signOut } = useClerk();
  const { user } = useUser();
  const [isRefused] = useState(() => cameStraightBack(back.url));
  const goesOn = back.isAsked && !isRefused;

  useEffect(() => {
    if (goesOn) leave();
  }, [goesOn, leave]);

  if (goesOn) return null;

  return (
    <>
      <Title>You’re signed in</Title>
      <Lead>
        as <b>{user?.primaryEmailAddress?.emailAddress}</b>
      </Lead>
      {isRefused && (
        <Problem>
          {back.site.name} sent you back here. Sign out, then sign in again.
        </Problem>
      )}
      <Button type="button" look="primary" onClick={() => leave()}>
        Go to {back.site.name}
      </Button>
      <Button
        type="button"
        onClick={() => {
          forgetTrip();
          void signOut({ redirectUrl: pageWith("/", back) });
        }}
      >
        Sign out
      </Button>
    </>
  );
}
