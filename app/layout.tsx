import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";
import { ScrollToTop } from "@/src/components/scroll-to-top";
import { SITE } from "@/src/shared/config/site-config";


export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | Hurghada Tours, Desert Safaris & Red Sea Excursions`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "Discover Hurghada and the Red Sea with Tiaa Egypt. Book desert safaris, island boat trips, snorkeling, diving, and guided day tours across Egypt.",
  keywords: [
    "Tiaa Egypt",
    "Hurghada tours",
    "Hurghada excursions",
    "desert safari Hurghada",
    "Red Sea boat trips",
    "snorkeling Hurghada",
    "scuba diving Red Sea",
    "Luxor day trips from Hurghada",
    "Egypt tours",
  ],
  openGraph: {
    type: "website",
    url: SITE.url,
    siteName: SITE.name,
    locale: "en_US",
    title: `${SITE.name} | Hurghada Tours, Desert Safaris & Red Sea Excursions`,
    description:
      "Discover Hurghada and the Red Sea with Tiaa Egypt. Book desert safaris, island boat trips, snorkeling, diving, and guided day tours across Egypt.",
    images: [
      {
        url: "/Home/hero/Hero.png",
        width: 1200,
        height: 630,
        alt: "Tiaa Egypt — Hurghada Tours & Red Sea Excursions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} | Hurghada Tours, Desert Safaris & Red Sea Excursions`,
    description:
      "Discover Hurghada and the Red Sea with Tiaa Egypt. Book desert safaris, island boat trips, snorkeling, diving, and guided day tours across Egypt.",
    images: ["/Home/hero/Hero.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
    >
      <body className="flex min-h-full flex-col">
        <ScrollToTop />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
