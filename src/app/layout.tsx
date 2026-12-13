import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import ContactDock from "@/components/ContactDock";
import JsonLd from "@/components/JsonLd";
import { businessJsonLd } from "@/lib/seo";
import { site } from "@/data/site";
import "./globals.css";

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-display", display: "swap" });
const sans = Jost({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Sherwood Floors | Flooring Installation Dublin", template: "%s | Sherwood Floors" },
  description:
    "Sherwood Floors — premium flooring installation in Dublin, Meath, Kildare and Wicklow. Laminate, LVT, engineered wood, herringbone, staircases and subfloor levelling.",
  applicationName: site.name,
  icons: {
    icon: [{ url: "/favicon-48.png", sizes: "48x48", type: "image/png" }, { url: "/icon-512.png", sizes: "512x512", type: "image/png" }],
    apple: "/apple-touch-icon.png",
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#1c3f2e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IE" className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        {/* Enables scroll-reveal styles only when JS runs; failsafe reveals everything if the app never hydrates */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');setTimeout(function(){if(window.__sfReveal)return;document.querySelectorAll('[data-reveal]').forEach(function(e){e.classList.add('is-visible')})},3000);",
          }}
        />
      </head>
      <body>
        <Header />
        <main id="main" className="page-enter">
          {children}
        </main>
        <Footer />
        <ContactDock />
        <Reveal />
        <JsonLd data={businessJsonLd()} />
      </body>
    </html>
  );
}
