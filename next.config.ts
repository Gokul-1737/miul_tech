import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";
const adsenseEnabled = process.env.NEXT_PUBLIC_ADSENSE_ENABLED === "true";
const hasGoogleTag = Boolean(
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ||
    process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim() ||
    process.env.NEXT_PUBLIC_GTM_ID?.trim(),
);
const cmpOrigin = (() => {
  const raw = process.env.NEXT_PUBLIC_CMP_SCRIPT_URL?.trim();
  if (!raw) return null;
  try {
    return new URL(raw).origin;
  } catch {
    return null;
  }
})();

const LONG_EDGE_CACHE =
  "public, max-age=2592000, s-maxage=2592000, stale-while-revalidate=86400";
const METADATA_CACHE =
  "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400";

function buildContentSecurityPolicy(): string {
  const scriptSrc = [
    "'self'",
    "'unsafe-inline'",
    ...(!isProd ? ["'unsafe-eval'"] : []),
    ...(hasGoogleTag ? ["https://www.googletagmanager.com", "https://www.googleadservices.com"] : []),
    ...(cmpOrigin ? [cmpOrigin] : []),
    ...(adsenseEnabled
      ? ["https://pagead2.googlesyndication.com", "https://adservice.google.com"]
      : []),
  ].join(" ");

  const connectSrc = [
    "'self'",
    ...(hasGoogleTag
      ? [
          "https://www.google-analytics.com",
          "https://analytics.google.com",
          "https://www.googletagmanager.com",
          "https://www.google.com",
          "https://googleads.g.doubleclick.net",
        ]
      : []),
    ...(cmpOrigin ? [cmpOrigin] : []),
    ...(adsenseEnabled
      ? [
          "https://pagead2.googlesyndication.com",
          "https://googleads.g.doubleclick.net",
          "https://ep1.adtrafficquality.google",
          "https://ep2.adtrafficquality.google",
        ]
      : []),
  ].join(" ");

  const frameSrc = [
    "'self'",
    ...(hasGoogleTag ? ["https://www.googletagmanager.com"] : []),
    ...(cmpOrigin ? [cmpOrigin] : []),
    ...(adsenseEnabled
      ? [
          "https://googleads.g.doubleclick.net",
          "https://tpc.googlesyndication.com",
          "https://www.google.com",
        ]
      : []),
  ].join(" ");

  const directives = [
    "default-src 'self'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'self'",
    "object-src 'self'",
    `frame-src ${frameSrc}`,
    "img-src 'self' data: blob: https:",
    "font-src 'self' data:",
    "style-src 'self' 'unsafe-inline'",
    `script-src ${scriptSrc}`,
    `connect-src ${connectSrc}`,
  ];

  return directives.join("; ");
}

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/pdf-tools",
        destination: "/documents",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "Content-Security-Policy",
            value: buildContentSecurityPolicy(),
          },
        ],
      },
      {
        source: "/documents/:path*",
        headers: [{ key: "Cache-Control", value: LONG_EDGE_CACHE }],
      },
      {
        source: "/prompts/:path*.svg",
        headers: [{ key: "Cache-Control", value: LONG_EDGE_CACHE }],
      },
      {
        source: "/miul%20Logo%20Maroon.svg",
        headers: [{ key: "Cache-Control", value: LONG_EDGE_CACHE }],
      },
      {
        source: "/opengraph-image",
        headers: [{ key: "Cache-Control", value: LONG_EDGE_CACHE }],
      },
      {
        source: "/twitter-image",
        headers: [{ key: "Cache-Control", value: LONG_EDGE_CACHE }],
      },
      {
        source: "/apple-icon",
        headers: [{ key: "Cache-Control", value: LONG_EDGE_CACHE }],
      },
      {
        source: "/icon.svg",
        headers: [{ key: "Cache-Control", value: LONG_EDGE_CACHE }],
      },
      {
        source: "/sitemap.xml",
        headers: [{ key: "Cache-Control", value: METADATA_CACHE }],
      },
      {
        source: "/robots.txt",
        headers: [{ key: "Cache-Control", value: METADATA_CACHE }],
      },
      {
        source: "/api/:path*",
        headers: [{ key: "Cache-Control", value: "no-store, max-age=0" }],
      },
    ];
  },
};

export default nextConfig;
