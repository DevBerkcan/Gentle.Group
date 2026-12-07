'use client'

import Script from 'next/script'
import { useEffect, useState } from 'react'

// Analytics IDs
const GTM_ID = 'GTM-NVTSGS3W'
const GA4_ID: string = 'G-XXXXXXXXXX' // Deine GA4 Measurement ID
const META_PIXEL_ID: string = 'XXXXXXXXXX' // Deine Meta Pixel ID
const CLARITY_ID = 'zpa0ndk1m6' // Deine Microsoft Clarity ID

export default function Analytics() {
  const [analytics, setAnalytics] = useState(false)
  const [marketing, setMarketing] = useState(false)

  useEffect(() => {
    const handleConsent = () => {
      let prefs = { analytics: false, marketing: false }
      try {
        const saved = JSON.parse(localStorage.getItem('cookie-preferences') || '{}')
        prefs = { analytics: saved.analytics === true, marketing: saved.marketing === true }
      } catch {}
      setAnalytics(prefs.analytics)
      setMarketing(prefs.marketing)
    }
    handleConsent()
    window.addEventListener('cookie-consent-given', handleConsent)
    return () => window.removeEventListener('cookie-consent-given', handleConsent)
  }, [])

  // Nur Analytics laden wenn Consent gegeben wurde
  if (!analytics && !marketing) return null

  return (
    <>
      {analytics && (<>
      {/* Google Tag Manager */}
      <Script id="google-tag-manager" strategy="afterInteractive">
        {`
          (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','${GTM_ID}');
        `}
      </Script>

      {GA4_ID !== 'G-XXXXXXXXXX' && (<>
      {/* Google Analytics 4 */}
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA4_ID}');
        `}
      </Script>
      </>)}

      </>)}
      {marketing && META_PIXEL_ID !== 'XXXXXXXXXX' && (<>
      {/* Meta Pixel (Facebook/Instagram) */}
      <Script id="meta-pixel" strategy="afterInteractive">
        {`
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '${META_PIXEL_ID}');
          fbq('track', 'PageView');
        `}
      </Script>
      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: 'none' }}
          src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
          alt=""
        />
      </noscript>

      </>)}
      {analytics && (<>
      {/* Microsoft Clarity */}
      <Script id="microsoft-clarity" strategy="afterInteractive">
        {`
          (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            c[a]('consentv2', {ad_Storage: 'denied', analytics_Storage: 'granted'});
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "${CLARITY_ID}");
        `}
      </Script>
      </>)}
    </>
  )
}

