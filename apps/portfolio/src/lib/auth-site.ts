import type { ClerkMiddlewareOptions } from "@clerk/nextjs/server";

/** Signs people in for every site on uptonm.dev. It lives in apps/auth. */
const AUTH_SITE = "https://auth.uptonm.dev/";
const THIS_SITE = "https://uptonm.dev";

// Previews and local builds use Clerk's development instance, which that page
// doesn't know. They keep their own form.
const isLive =
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY?.startsWith("pk_live_") ??
  false;

/** Where to sign in for the dashboard. Undefined where /sign-in has its own form. */
export const dashboardSignIn = isLive
  ? `${AUTH_SITE}?redirect_url=${encodeURIComponent(`${THIS_SITE}/admin`)}`
  : undefined;

export const clerkOptions = (
  isLive ? { signInUrl: AUTH_SITE } : {}
) satisfies ClerkMiddlewareOptions;

/**
 * Whether a session was made for another site on uptonm.dev.
 *
 * Clerk marks a session with a site (`azp`). After signing in, that can be the
 * auth site, because that's where the person came from. That page is ours and
 * signs people in anyway, so its sessions count here too. Every other site's
 * sessions are refused.
 *
 * Some sessions name no site. Clerk's `authorizedParties` would refuse those,
 * and send people back and forth without end.
 * https://github.com/clerk/javascript/issues/9249
 */
export function isFromAnotherSite(session: { azp?: string }) {
  const ours = [THIS_SITE, new URL(AUTH_SITE).origin];
  return isLive && !!session.azp && !ours.includes(session.azp);
}

/** Leads to a new session: the middleware drops the one this site has. */
export const signInAgain = "/sign-in?again";

/** What somebody sees with a session for another site. It names that site. */
export function refusalPage({ azp = "" }: { azp?: string }) {
  // Only a plain host name gets into the page.
  const host = /^https?:\/\/([a-z0-9.-]+)(?::\d+)?$/i.exec(azp)?.[1];
  return `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>uptonm.dev</title>
<body style="font: 16px/1.5 system-ui; margin: 20vh auto; max-width: 24rem; padding: 0 1rem">
<p>This session is for ${host ?? "another site"}.</p>
<p><a href="${signInAgain}">Sign in to uptonm.dev again</a></p>
`;
}
