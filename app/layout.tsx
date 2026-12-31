import type { Metadata } from "next";
import { Instrument_Sans, Instrument_Serif } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { siteUrl } from "@/lib/site-routes";
import { themeScript } from "@/lib/theme";
import { MatGuides, Ruler } from "@/components/layout/MatGuides";
import { Nav } from "@/components/sections/Nav";
import { Footer } from "@/components/sections/Footer";
import { HideOnTyping } from "@/components/typing/HideOnTyping";

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Wince Larcen Rivano | AI Engineer",
    template: "%s | Wince Larcen Rivano",
  },
  description:
    "I turn great ideas into things people actually use. Portfolio of Wince Larcen M. Rivano, AI Engineer.",
  alternates: { canonical: "./" },
  openGraph: { type: "website", siteName: "Wince Larcen Rivano", url: "./" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${instrumentSerif.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <div className="sheet bg-blueprint relative isolate flex min-h-svh flex-col">
          <MatGuides />
          <Ruler side="top" />
          <div className="flex-1">
            <Nav />
            <main>{children}</main>
          </div>
          <HideOnTyping>
            <Footer />
          </HideOnTyping>
        </div>
        <Analytics />
      </body>
    </html>
  );
}
