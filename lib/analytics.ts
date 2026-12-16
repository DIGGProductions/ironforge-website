// Google tag (gtag.js) settings for GA4 and Google Ads conversion tracking.
//
// Every value comes from a NEXT_PUBLIC_ environment variable set in Vercel. They are
// read at build time, so a change in Vercel only takes effect after a redeploy.
// With none of them set, no Google script loads and nothing is tracked.
//
//   NEXT_PUBLIC_GA_ID                     GA4 Measurement ID, e.g. G-XXXXXXXXXX
//   NEXT_PUBLIC_GOOGLE_ADS_ID             Google Ads tag ID, e.g. AW-1234567890
//   NEXT_PUBLIC_GOOGLE_ADS_BOOKING_LABEL  Conversion label of the Ads "booking request"
//                                         conversion action (the part after the slash in
//                                         send_to: 'AW-1234567890/AbC-D_efG-h12_34-567')

function clean(value: string | undefined, pattern: RegExp): string | undefined {
  const v = value?.trim();
  return v && pattern.test(v) ? v : undefined;
}

export const GA_ID = clean(process.env.NEXT_PUBLIC_GA_ID, /^G-[A-Z0-9]+$/);
export const ADS_ID = clean(process.env.NEXT_PUBLIC_GOOGLE_ADS_ID, /^AW-[0-9]+$/);
export const ADS_BOOKING_LABEL = clean(
  process.env.NEXT_PUBLIC_GOOGLE_ADS_BOOKING_LABEL,
  /^[A-Za-z0-9_-]+$/,
);

type Gtag = (...args: unknown[]) => void;

function gtag(...args: unknown[]) {
  if (typeof window === "undefined") return;
  const g = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof g === "function") g(...args);
}

/**
 * Call only after a booking request was confirmed delivered (FormSubmit returned
 * success). Sends a GA4 `generate_lead` event and, when configured, the Google Ads
 * booking conversion. Safe to call when tracking is not set up: it does nothing.
 */
export function trackBookingRequest(kind: "inspection" | "fleet") {
  if (GA_ID) {
    gtag("event", "generate_lead", { form_kind: kind });
  }
  if (ADS_ID && ADS_BOOKING_LABEL) {
    gtag("event", "conversion", { send_to: `${ADS_ID}/${ADS_BOOKING_LABEL}` });
  }
}
