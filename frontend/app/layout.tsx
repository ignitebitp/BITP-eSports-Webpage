import type { Metadata } from "next";
import "./globals.css";
import { ModalProvider } from "@/context/ModalContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EsportsModals from "@/components/EsportsModals";
import Toast from "@/components/Toast";
import CookieConsent from "@/components/CookieConsent";
import { SITE_ORIGIN } from "@/utils/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: {
    default: "BITPeSports | Campus Gaming & Collegiate Esports",
    template: "%s | BITPeSports",
  },
  description: "Join BITPeSports, the student-led campus esports community for competitive teams, casual lobbies, tournaments, and gaming events.",
  alternates: { canonical: "/" },
  keywords: ["BITPeSports", "Collegiate Esports", "Campus Gaming", "Student Union", "Valorant", "Rocket League", "Smash Bros", "NACE Starleague", "ECAC"],
  openGraph: {
    type: "website",
    siteName: "BITPeSports",
    title: "BITPeSports | Campus Gaming & Collegiate Esports",
    description: "Join the student-led campus esports community for competitive teams, casual lobbies, tournaments, and gaming events.",
    url: SITE_ORIGIN,
    images: [{ url: "/resources/about/esports-arena.webp", width: 1200, height: 800, alt: "A player competing at a gaming station in an esports arena" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "BITPeSports | Campus Gaming & Collegiate Esports",
    description: "Join the student-led campus esports community for competitive teams, casual lobbies, tournaments, and gaming events.",
    images: ["/resources/about/esports-arena.webp"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700;800&family=Hanken+Grotesk:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#0a0b0e] text-[#e2e2ea] antialiased min-h-screen flex flex-col font-body-md selection:bg-[#cdf200] selection:text-[#0c0e14]">
        <ModalProvider>
          <Navbar />
          <div className="flex-grow flex flex-col">
            {children}
          </div>
          <Footer />
          <EsportsModals />
          <Toast />
          <CookieConsent />
        </ModalProvider>
      </body>
    </html>
  );
}
