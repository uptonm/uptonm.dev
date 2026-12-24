import { ClerkProvider } from "@clerk/nextjs";
import type { ReactNode } from "react";

/**
 * Only ever this site: Clerk's own pages must not be a way in or out. Clerk's
 * ready-made forms aren't used here, and signing in would wait for them.
 */
export default function SignInLayout({ children }: { children: ReactNode }) {
  return (
    <ClerkProvider
      signInUrl="/"
      signUpUrl="/"
      afterSignOutUrl="/"
      prefetchUI={false}
    >
      {children}
    </ClerkProvider>
  );
}
