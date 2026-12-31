import type { Metadata } from "next";

export const DEFAULT_SITE_URL = "https://miultech.vercel.app";

function normalizeOrigin(rawUrl: string | undefined): string | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  const candidate = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return null;
    }
    return parsed.origin;
  } catch {
    return null;
  }
}

/**
 * Resolves the canonical base URL for metadata, robots, and sitemap generation.
 * Supports future custom domains via NEXT_PUBLIC_SITE_URL while preserving
 * Vercel preview deployment URLs and defaulting safely to https://miultech.vercel.app.
 */
export function getSiteUrl(): string {
  const configured = normalizeOrigin(process.env.NEXT_PUBLIC_SITE_URL);
  if (configured) {
    return configured;
  }

  if (process.env.VERCEL_ENV === "preview") {
    const previewOrigin = normalizeOrigin(process.env.VERCEL_URL);
    if (previewOrigin) {
      return previewOrigin;
    }
  }

  return DEFAULT_SITE_URL;
}

export function getCanonicalPath(path: string): string {
  if (!path || path === "/") return "/";
  return path.startsWith("/") ? path : `/${path}`;
}

export function buildAbsoluteUrl(path: string): string {
  return new URL(getCanonicalPath(path), getSiteUrl()).toString();
}

export function createPageMetadata(options: {
  title: Metadata["title"];
  description: string;
  path: string;
  index?: boolean;
  follow?: boolean;
}): Metadata {
  const canonicalPath = getCanonicalPath(options.path);
  const index = options.index ?? true;
  const follow = options.follow ?? true;
  const ogTitle =
    typeof options.title === "string"
      ? options.title
      : typeof options.title === "object" && options.title && "absolute" in options.title
        ? options.title.absolute
        : "miul_tech";

  return {
    title: options.title,
    description: options.description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: "miul_tech",
      title: ogTitle,
      description: options.description,
      url: canonicalPath,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: "miul_tech — Minimalist AI Tools, Prompts & Open-Source Directory",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: options.description,
      images: ["/twitter-image"],
    },
    robots: {
      index,
      follow,
    },
  };
}
