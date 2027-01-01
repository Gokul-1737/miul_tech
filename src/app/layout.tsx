import type { Metadata, Viewport } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { GoogleTagsAndConsent } from "@/components/analytics/GoogleTagsAndConsent";
import { getSiteUrl } from "@/lib/site";

const siteUrl = getSiteUrl();
const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim();
const hasValidAdSenseClient = Boolean(adsenseClient && /^ca-pub-\d{10,20}$/.test(adsenseClient));

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "miul_tech — Minimalist AI Tools, Prompts & Open-Source Directory",
    template: "%s | miul_tech",
  },
  description:
    "Explore AI platforms, practical copyable prompts, open-source GitHub repositories, reference documents, and objective guides in one clean directory.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "miul_tech",
    title: "miul_tech — Minimalist AI Tools, Prompts & Open-Source Directory",
    description:
      "Explore AI platforms, practical prompts, open-source repositories, and reference documents.",
  },
  twitter: {
    card: "summary_large_image",
    title: "miul_tech — Minimalist AI Directory",
    description:
      "Clean, editorial-grade directory for AI tools, practical prompts, GitHub projects, and reference documents.",
  },
  robots: {
    index: true,
    follow: true,
  },
  ...(hasValidAdSenseClient && adsenseClient
    ? {
        other: {
          "google-adsense-account": adsenseClient,
        },
      }
    : {}),
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-dvh flex flex-col bg-white text-[#111827]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <GoogleTagsAndConsent />
      </body>
    </html>
  );
}
