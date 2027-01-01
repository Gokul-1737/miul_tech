/**
 * Serves root /ads.txt strictly when a verified publisher entry is configured via
 * ADSENSE_ADS_TXT_RECORD or NEXT_PUBLIC_ADSENSE_CLIENT (e.g. ca-pub-1234567890123456).
 * Never emits placeholder or dummy publisher IDs.
 */
function resolveAuthorizedSellerRecord(): string | null {
  const explicitRecord = process.env.ADSENSE_ADS_TXT_RECORD?.trim();
  if (explicitRecord && !explicitRecord.toLowerCase().includes("example")) {
    return `${explicitRecord}\n`;
  }

  const clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim();
  if (clientId && /^ca-pub-\d{10,20}$/.test(clientId)) {
    const publisherId = clientId.replace(/^ca-/, "");
    return `google.com, ${publisherId}, DIRECT, f08c47fec0942fa0\n`;
  }

  return null;
}

export function GET() {
  const body = resolveAuthorizedSellerRecord();
  if (!body) {
    return new Response("ads.txt is not configured yet.\n", {
      status: 404,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store, max-age=0",
      },
    });
  }

  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
    },
  });
}
