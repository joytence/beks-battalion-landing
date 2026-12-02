import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Bebas_Neue, Monoton, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import { CookieConsent } from "./CookieConsent";
import "./globals.css";

const googleTagManagerId = "GTM-NRZ7WG9H";
const internalTrafficCookieName = "jsp_internal";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas-neue",
});

const monoton = Monoton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-monoton",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.joystageproductions.com"),
  title: "Joy Stage Productions | Live Entertainment in San Diego",
  description: "Live shows and tailored entertainment by Joy Stage Productions in San Diego and Southern California.",
  icons: {
    icon: "/joy-stage-favicon.png",
    shortcut: "/joy-stage-favicon.png",
    apple: "/joy-stage-favicon.png",
  },
  openGraph: {
    title: "Joy Stage Productions | Live Entertainment in San Diego",
    description: "Live shows and tailored entertainment by Joy Stage Productions in San Diego and Southern California.",
    url: "https://www.joystageproductions.com",
    siteName: "Joy Stage Productions LLC",
    images: [
      {
        url: "/assets/jsp-logo-dark-transparent.png",
        width: 1254,
        height: 1254,
        alt: "Joy Stage Productions logo",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Joy Stage Productions | Live Entertainment in San Diego",
    description: "Live shows and tailored entertainment by Joy Stage Productions in San Diego and Southern California.",
    images: ["/assets/jsp-logo-dark-transparent.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <Script id="joy-stage-internal-traffic-cookie" strategy="beforeInteractive">
          {`(function(){try{var p=new URLSearchParams(window.location.search);if(p.get('internal')==='1'){var s=window.location.protocol==='https:'?'; Secure':'';document.cookie='${internalTrafficCookieName}=true; Max-Age=31536000; Path=/; SameSite=Lax'+s;}}catch(e){}})();`}
        </Script>
        <Script id="google-tag-manager" strategy="beforeInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${googleTagManagerId}');`}
        </Script>
      </head>
      <body className={`${spaceGrotesk.variable} ${bebasNeue.variable} ${monoton.variable}`}>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${googleTagManagerId}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
