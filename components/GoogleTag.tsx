import Script from "next/script";
import { ADS_ID, GA_ID } from "@/lib/analytics";

// Loads gtag.js once and configures GA4 and Google Ads when their IDs are set in Vercel.
// Renders nothing when neither ID is set, so local builds and previews stay untracked.
export default function GoogleTag() {
  const ids = [GA_ID, ADS_ID].filter((v): v is string => Boolean(v));
  if (ids.length === 0) return null;

  const config = ids.map((id) => `gtag('config', ${JSON.stringify(id)});`).join("\n");

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ids[0])}`}
        strategy="afterInteractive"
      />
      <Script id="google-tag" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
${config}`}
      </Script>
    </>
  );
}
