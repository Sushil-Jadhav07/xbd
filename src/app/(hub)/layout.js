import Script from "next/script";
import "@/styles/xbd/rewire-module.css";
import { GtmHead, FontLinks, HUB_FONTS } from "@/components/xbd/Head";

import Consent from "@/components/xbd/Consent";
export const metadata = {
  metadataBase: new URL("https://www.xbd.co.in"),
  verification: { google: "75FfeeHKSNQXEuZ6uPfpLFAR5Esv0x62RUfZ0NuneRw" },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#18202E",
};

export default function HubLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <GtmHead />
        <FontLinks href={HUB_FONTS} />
      </head>
      <body data-chrome-only="">
        {children}
        <Script src="/rewire/rewire-config.js" strategy="beforeInteractive" />
        <Script src="/rewire/rewire-module.js" strategy="beforeInteractive" />
        <Consent />
      </body>
    </html>
  );
}
