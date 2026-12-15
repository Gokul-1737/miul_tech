import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";
const adsenseEnabled = process.env.NEXT_PUBLIC_ADSENSE_ENABLED === "true";

function buildContentSecurityPolicy(): string {
  const scriptSrc = [
    "'self'",
    "'unsafe-inline'",
    ...(!isProd ? ["'unsafe-eval'"] : []),
    ...(adsenseEnabled
      ? ["https://pagead2.googlesyndication.com", "https://adservice.google.com"]
      : []),
  ].join(" ");

  const connectSrc = [
    "'self'",
    "https://formsubmit.co",
    ...(adsenseEnabled
      ? [
          "https://pagead2.googlesyndication.com",
          "https://googleads.g.doubleclick.net",
        ]
      : []),
  ].join(" ");

  const frameSrc = [
    "'self'",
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
    ];
  },
};

export default nextConfig;
