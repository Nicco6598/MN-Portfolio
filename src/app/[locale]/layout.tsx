import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import { DM_Sans, JetBrains_Mono } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import "../globals.css";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import IntroLoader from "@/components/layout/intro-loader";
import CustomCursor from "@/components/layout/custom-cursor";
import SmoothScroll from "@/components/layout/smooth-scroll";

const dmSans = DM_Sans({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-display",
  display: "swap",
  preload: true,
});

const jetbrainsMono = JetBrains_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mn-portfolio-orpin.vercel.app"),
  title: {
    default: "Marco Niccolini — Web & Blockchain Engineer",
    template: "%s · Marco Niccolini",
  },
  description:
    "Web & Blockchain Engineer. dApps, smart contract (Ethereum/Polygon), React + Solidity + Node.js. 9 progetti shippati, 7 audit.",
  openGraph: {
    title: "Marco Niccolini — Web & Blockchain Engineer",
    description:
      "Building bold digital experiences and decentralized infrastructures.",
    url: "https://mn-portfolio-orpin.vercel.app",
    siteName: "Marco Niccolini Portfolio",
    images: [
      {
        url: "/og-cover.png",
        width: 1200,
        height: 630,
        alt: "Marco Niccolini — Web & Blockchain Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@nicco6598",
  },
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={`${dmSans.variable} ${jetbrainsMono.variable} bg-void`}
    >
      <body className="antialiased text-frost bg-void" style={{ fontFamily: "var(--font-display)" }}>
        <NextIntlClientProvider messages={messages}>
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>

          <IntroLoader />
          <CustomCursor />
          {/* Ambient glow top-right */}
          <div
            className="pointer-events-none fixed top-0 right-0 w-[600px] h-[600px] opacity-[0.06]"
            style={{
              background:
                "radial-gradient(circle at top right, #00FFEA, transparent 65%)",
            }}
            aria-hidden="true"
          />
          {/* Ambient glow bottom-left */}
          <div
            className="pointer-events-none fixed bottom-0 left-0 w-[500px] h-[500px] opacity-[0.05]"
            style={{
              background:
                "radial-gradient(circle at bottom left, #7B2FFF, transparent 65%)",
            }}
            aria-hidden="true"
          />
          <SmoothScroll>
            <Navbar />
            <main id="main-content" className="relative z-10">
              {children}
            </main>
            <Footer />
          </SmoothScroll>
          <Analytics />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
