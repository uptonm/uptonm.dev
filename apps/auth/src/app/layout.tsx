import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "@/styles/globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  // Only the code needs it, and that comes later.
  preload: false,
});

export const metadata: Metadata = {
  title: "Sign in",
  applicationName: "uptonm.dev",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#09090a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body>
        {/*
          Only ever this site: Clerk's own pages must not be a way in or out.
          Clerk's ready-made forms aren't used, and signing in would wait for them.
        */}
        <ClerkProvider
          signInUrl="/"
          signUpUrl="/"
          afterSignOutUrl="/"
          prefetchUI={false}
        >
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}
