import Script from "next/script";
import { GA4_MEASUREMENT_ID, GOOGLE_ADS_ID } from "@/lib/google-analytics";

const GoogleTag = () => (
  <>
    <Script
      src={`https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`}
      strategy="afterInteractive"
    />
    <Script id="google-tag-init" strategy="afterInteractive">
      {`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '${GA4_MEASUREMENT_ID}');
        gtag('config', '${GOOGLE_ADS_ID}');
      `}
    </Script>
  </>
);

export default GoogleTag;