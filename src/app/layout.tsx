import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { GeistPixelSquare } from "geist/font/pixel";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bookcontextprotocol.com"),
  title: "Book Context Protocol — Licensed Book Retrieval for AI",
  description:
    "Bring books, papers, and deep reference material into AI workflows with clean citations, usage policies, and a path to paying rights holders. Open spec.",
  openGraph: {
    title: "Book Context Protocol — Licensed Book Retrieval for AI",
    description:
      "Bring books, papers, and deep reference material into AI workflows with clean citations, usage policies, and a path to paying rights holders. Open spec.",
    url: "https://bookcontextprotocol.com",
    siteName: "Book Context Protocol",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Book Context Protocol — Licensed book retrieval for AI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Book Context Protocol — Licensed Book Retrieval for AI",
    description:
      "Bring books, papers, and deep reference material into AI workflows with clean citations, usage policies, and a path to paying rights holders. Open spec.",
    images: ["/opengraph-image"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${GeistPixelSquare.variable} font-sans antialiased`}
      >
        {children}
        <Analytics />
        <Script id="ipblender-config" strategy="afterInteractive">
          {`window.ipb=window.ipb||function(){(window.ipb.q=window.ipb.q||[]).push(arguments)};window.ipb.l=+new Date();window.ipb('config','site_6ddb31eee0c9455b','ipb_d75301863e422b14f0f1ae09be2eba3d0581a9842407a0dddc74fab54e5dad39');`}
        </Script>
        <Script id="ipblender" src="https://www.ipblender.com/dist/ipblender.min.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
