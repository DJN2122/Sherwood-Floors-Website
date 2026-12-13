import type { Metadata } from "next";
import { site } from "@/data/site";

/** Build per-page metadata with canonical URL and Open Graph tags. */
export function pageMeta({ title, description, path, image }: { title: string; description: string; path: string; image?: string }): Metadata {
  const url = `${site.url}${path}`;
  const ogImage = image ?? "/og-image.jpg";
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      locale: "en_IE",
      type: "website",
      images: [{ url: ogImage, ...(image ? {} : { width: 1200, height: 630 }), alt: "Sherwood Floors" }],
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage] },
  };
}

/** LocalBusiness structured data — only verified details supplied by the business. */
export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": `${site.url}/#business`,
    name: site.name,
    url: `${site.url}/`,
    logo: `${site.url}/brand/logo-full-green.png`,
    image: `${site.url}/og-image.jpg`,
    telephone: site.phone.e164,
    email: site.email,
    description:
      "Domestic and commercial flooring installation: laminate, LVT, engineered wood, herringbone, staircases and subfloor preparation and levelling.",
    areaServed: [
      { "@type": "City", name: "Dublin" },
      { "@type": "AdministrativeArea", name: "County Dublin" },
      { "@type": "AdministrativeArea", name: "County Meath" },
      { "@type": "AdministrativeArea", name: "County Kildare" },
      { "@type": "AdministrativeArea", name: "County Wicklow" },
      { "@type": "City", name: "Drogheda" },
    ],
    sameAs: [site.instagram.url],
    knowsAbout: ["Laminate flooring", "LVT flooring", "Engineered wood flooring", "Herringbone flooring", "Staircase flooring", "Subfloor levelling"],
  };
}
