import Script from "next/script";

const EEA_UK_CH_REGIONS = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR",
  "HU", "IS", "IE", "IT", "LV", "LI", "LT", "LU", "MT", "NL", "NO", "PL",
  "PT", "RO", "SK", "SI", "ES", "SE", "GB", "CH",
];

function isValidGtagId(value: string | undefined): value is string {
  return Boolean(value && /^(G|AW|GT)-[A-Z0-9]+$/i.test(value.trim()));
}

function isValidGtmId(value: string | undefined): value is string {
  return Boolean(value && /^GTM-[A-Z0-9]+$/i.test(value.trim()));
}

function isValidAdSenseClient(value: string | undefined): value is string {
  return Boolean(value && /^ca-pub-\d{10,20}$/.test(value.trim()));
}

export function GoogleTagsAndConsent() {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
  const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim();
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID?.trim();
  const cmpUrl = process.env.NEXT_PUBLIC_CMP_SCRIPT_URL?.trim();
  const adsenseEnabled = process.env.NEXT_PUBLIC_ADSENSE_ENABLED === "true";
  const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim();

  const validGa = isValidGtagId(gaId) ? gaId : null;
  const validAds = isValidGtagId(adsId) ? adsId : null;
  const validGtm = isValidGtmId(gtmId) ? gtmId : null;
  const validAdSense =
    adsenseEnabled && isValidAdSenseClient(adsenseClient) ? adsenseClient : null;

  const hasTracking = Boolean(validGa || validAds || validGtm);
  const primaryGtagId = validGa ?? validAds;

  if (!hasTracking && !validAdSense && !cmpUrl) {
    return null;
  }

  const consentBootstrap = hasTracking
    ? [
        "window.dataLayer = window.dataLayer || [];",
        "function gtag(){dataLayer.push(arguments);}",
        `gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied', regions: ${JSON.stringify(EEA_UK_CH_REGIONS)}, wait_for_update: 500 });`,
        "gtag('js', new Date());",
        ...(validGa ? [`gtag('config', '${validGa}');`] : []),
        ...(validAds ? [`gtag('config', '${validAds}');`] : []),
      ].join("\n")
    : "";

  return (
    <>
      {hasTracking && (
        <script
          id="google-consent-and-config"
          dangerouslySetInnerHTML={{ __html: consentBootstrap }}
        />
      )}

      {cmpUrl && <Script id="google-certified-cmp" src={cmpUrl} strategy="afterInteractive" />}

      {primaryGtagId && !validGtm && (
        <Script
          id="google-tag-loader"
          src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(primaryGtagId)}`}
          strategy="afterInteractive"
        />
      )}

      {validGtm && (
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${validGtm}');`,
          }}
        />
      )}

      {validAdSense && (
        <Script
          id="google-adsense-script"
          async
          crossOrigin="anonymous"
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(validAdSense)}`}
          strategy="afterInteractive"
        />
      )}
    </>
  );
}
