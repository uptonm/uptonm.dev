import { clerkOptions, isFromAnotherSite, refusalPage } from "@/lib/auth-site";
import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// The portfolio is public. What isn't, checks access itself, inside the page,
// layout or action (see lib/admin.ts), which is Clerk's recommended pattern over
// path matching here. For the dashboard, this only explains a refusal.
export default clerkMiddleware(async (auth, request) => {
  const { pathname, searchParams } = request.nextUrl;

  // Without this site's session, Clerk has to hand over a new one.
  if (pathname === "/sign-in" && searchParams.has("again")) {
    const response = NextResponse.redirect(new URL("/admin", request.url));
    for (const { name } of request.cookies.getAll()) {
      if (name.startsWith("__session")) response.cookies.delete(name);
    }
    return response;
  }

  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    const { sessionClaims } = await auth();
    if (sessionClaims && isFromAnotherSite(sessionClaims)) {
      return new NextResponse(refusalPage(sessionClaims), {
        status: 403,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  }
}, clerkOptions);

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
    "/__clerk/:path*",
  ],
};
