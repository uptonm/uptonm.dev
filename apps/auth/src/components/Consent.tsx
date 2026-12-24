"use client";

import { OAuthConsent, useAuth, useClerk } from "@clerk/nextjs";
import { useEffect, useState } from "react";
import { NO_ANSWER } from "@/lib/problems";
import styles from "./Consent.module.css";
import { Problem } from "./Text";

/** Longer than Clerk's scripts need, even on a slow phone. */
const PATIENCE_MS = 15_000;

/** Every part of Clerk's stays. Its card only loses its box, and lines up with the rest. */
const LOOK = {
  variables: {
    colorPrimary: "var(--allow)",
    colorPrimaryForeground: "var(--on-accent)",
    colorBackground: "var(--bg)",
    colorForeground: "var(--text)",
    colorMutedForeground: "var(--text-muted)",
    colorNeutral: "var(--text-strong)",
    colorDanger: "var(--danger)",
    fontFamily: "var(--font-sans)",
    borderRadius: "var(--radius-10)",
  },
  elements: {
    rootBox: { width: "100%" },
    cardBox: {
      width: "100%",
      border: 0,
      borderRadius: 0,
      boxShadow: "none",
      overflow: "visible",
    },
    card: {
      gap: "14px",
      padding: 0,
      border: 0,
      borderRadius: 0,
      boxShadow: "none",
      background: "none",
      textAlign: "start",
      // The address it leads back to. It says more than the name, so it stands out.
      '& [role="button"]': {
        padding: "2px 6px",
        borderRadius: "6px",
        background: "var(--bg-control-raised)",
        font: "500 14px / 20px var(--font-mono)",
        color: "var(--text-strong)",
        overflowWrap: "anywhere",
      },
    },
    // The agent's sign, with its name and the account beside it.
    header: {
      "& > div": {
        display: "grid",
        gridTemplateColumns: "auto 1fr",
        columnGap: "12px",
        alignItems: "center",
      },
    },
    logoGroup: { gridRow: "1 / 3", margin: 0 },
    headerTitle: {
      textAlign: "start",
      fontSize: "17px",
      color: "var(--text-strong)",
      overflowWrap: "anywhere",
      // A very long name can't push the rest away. The warning has all of it.
      display: "-webkit-box",
      WebkitLineClamp: 2,
      WebkitBoxOrient: "vertical",
      overflow: "hidden",
    },
    headerSubtitle: { textAlign: "start", overflowWrap: "anywhere" },
    // As in Button.module.css.
    button: {
      height: "var(--touch)",
      border: 0,
      borderRadius: "var(--radius-full)",
      font: "500 15px / 22px var(--font-sans)",
      '&[value="false"]': {
        background: "var(--bg-control-raised)",
        boxShadow: "inset 0 0 0 var(--hairline) var(--border-control)",
        color: "var(--text-strong)",
      },
      '&[value="true"]': {
        background: "var(--allow)",
        boxShadow: "var(--shadow-control)",
        color: "var(--on-accent)",
      },
      "&::before, &::after": { display: "none" },
    },
    footer: { background: "none" },
  },
};

/**
 * Clerk's own question, only styled. It names the agent, what it gets and the
 * address it leads back to, and sends the answer. None of that may be hidden.
 */
export function Consent() {
  const { loaded, status } = useClerk();
  const { isLoaded, isSignedIn } = useAuth();
  const [isLate, setIsLate] = useState(false);

  useEffect(() => {
    if (loaded) return;
    const timer = setTimeout(() => setIsLate(true), PATIENCE_MS);
    return () => clearTimeout(timer);
  }, [loaded]);

  if (status === "error" || (isLate && !loaded)) {
    return <Problem>{NO_ANSWER}</Problem>;
  }
  if (isLoaded && !isSignedIn) {
    return (
      <Problem>
        You’re signed out. Go back to the agent and connect it again.
      </Problem>
    );
  }
  return (
    <div className={styles.consent}>
      <OAuthConsent
        appearance={LOOK}
        fallback={<p role="status">One moment</p>}
      />
    </div>
  );
}
