import { requireAdmin } from "@/lib/admin";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Every page checks this too: a page can render without its layout.
  await requireAdmin();
  return children;
}
