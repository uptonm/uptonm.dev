import { dashboardSignIn } from "@/lib/auth-site";
import { SignIn } from "@clerk/nextjs";
import Link from "next/link";
import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false, follow: false },
};

export default function SignInPage() {
  if (dashboardSignIn) redirect(dashboardSignIn);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 px-6 py-16">
      <SignIn forceRedirectUrl="/admin" fallbackRedirectUrl="/admin" />
      <Link
        href="/"
        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        ← Back home
      </Link>
    </main>
  );
}
