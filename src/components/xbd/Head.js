// Shared <head> pieces for the redesigned XBD root layouts.

// Search Console verification. Google Tag Manager itself is loaded by Consent.js, only after the visitor accepts cookies.
export function GtmHead() {
  return <meta name="google-site-verification" content="MxtEJ2CRYxmaQ4qEsgt8oCNDcRAxysQqsReajPpKDO4" />;
}

const SITE_FONTS =
  "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,400;1,700&family=Source+Sans+3:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500&display=swap";
export const HUB_FONTS =
  "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Source+Sans+3:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500&display=swap";
export const MODULE_FONTS =
  "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,500;1,600&family=Source+Sans+3:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap";

export function FontLinks({ href = SITE_FONTS }) {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link
        rel="stylesheet"
        href={href}
      />
    </>
  );
}
