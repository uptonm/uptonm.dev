import { ClerkProvider } from "@clerk/nextjs";
import type { ReactNode } from "react";

/** As for signing in, but with Clerk's ready-made parts: the question is one of them. */
export default function ConsentLayout({ children }: { children: ReactNode }) {
  return (
    <ClerkProvider
      signInUrl="/"
      signUpUrl="/"
      afterSignOutUrl="/"
      localization={{
        oauthConsent: {
          subtitle: "You’re signed in as {{identifier}}",
          scopeList: { title: "What it gets to know about you" },
          warning:
            "It sends you back to {{domainAction}}. Only allow it if you know that address. An agent can give itself any name.",
          action__deny: "Don’t allow",
          action__allow: "Allow",
          redirectNotice: "Both buttons lead to {{domainAction}}.",
          offlineAccessNotice: " It stays connected until you disconnect it.",
          viewFullUrl: "Show the whole address",
          redirectUriModal: {
            title: "The whole address",
            subtitle: "Make sure that it belongs to {{applicationName}}.",
          },
        },
      }}
    >
      {children}
    </ClerkProvider>
  );
}
