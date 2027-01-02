declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>,
): void {
  if (typeof window === "undefined") return;

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params ?? {});
    return;
  }

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: eventName, ...(params ?? {}) });
  }
}

export function trackContactConversion(): void {
  trackEvent("generate_lead", {
    lead_source: "contact_form",
  });

  const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim();
  const conversionLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL?.trim();
  if (adsId && conversionLabel && typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", "conversion", {
      send_to: `${adsId}/${conversionLabel}`,
    });
  }
}

export function trackDocumentDownload(doc: {
  id: string;
  title: string;
  format: string;
}): void {
  trackEvent("file_download", {
    file_id: doc.id,
    file_name: doc.title,
    file_extension: doc.format.toLowerCase(),
  });
}
