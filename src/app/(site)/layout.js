import Script from "next/script";
import "@/styles/xbd/rewire-module.css";
import "@/styles/xbd/chrome.css";
import "@/styles/xbd/site.css";
import "@/styles/xbd/overrides.css";
import "@/styles/xbd/enhance.css";
import Header from "@/components/xbd/Header";
import Footer from "@/components/xbd/Footer";
import Reveal from "@/components/xbd/Reveal";
import { GtmHead, FontLinks } from "@/components/xbd/Head";

import Consent from "@/components/xbd/Consent";
export const metadata = {
  metadataBase: new URL("https://www.xbd.co.in"),
  title: "XBD · Exponential by Design | Anuj Pandey",
  robots: { index: true, follow: true, "max-image-preview": "large" },
  verification: { google: "75FfeeHKSNQXEuZ6uPfpLFAR5Esv0x62RUfZ0NuneRw" },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#18202E",
};

export default function SiteLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <GtmHead />
        <FontLinks />
      </head>
      <body className="site">
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        {children}
        <Footer />
        <Reveal />
        <Script src="/rewire/rewire-config.js" strategy="beforeInteractive" />
        <Script src="/rewire/rewire-module.js" strategy="beforeInteractive" />
        <Consent />
      </body>
    </html>
  );
}
