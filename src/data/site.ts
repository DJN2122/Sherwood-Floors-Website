/**
 * Central business information. Update details here and they change everywhere
 * (header, footer, contact page, structured data, metadata).
 */
export const site = {
  name: "Sherwood Floors",
  tagline: "Flooring installation in Dublin & surrounding counties",
  // Live domain. NEXT_PUBLIC_SITE_URL can override it (e.g. for a staging copy).
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.sherwoodfloors.ie").replace(/\/$/, ""),
  yearsExperience: 7,
  phone: {
    display: "087 233 8638",
    href: "tel:+353872338638",
    e164: "+353872338638",
  },
  email: "sherwoodfloors@yahoo.com",
  instagram: {
    handle: "@sherwood_floors",
    url: "https://www.instagram.com/sherwood_floors/",
  },
  // WhatsApp number confirmed by the business (087 233 8638), in international format without "+".
  whatsapp: {
    number: "353872338638",
    message:
      "Hi Sherwood Floors, I'm interested in getting a quote for flooring installation. Could you please provide some more information?",
  },
  // Google Business Profile links — paste them in once the profile is set up.
  // While empty, the "view" button is hidden and "leave a review" falls back to email feedback.
  google: {
    reviewsUrl: "", // e.g. the Google Maps / Search link to the business profile reviews
    writeReviewUrl: "", // e.g. https://g.page/r/XXXXXXXX/review
  },
  areas: [
    { name: "Dublin", note: "City and county, north and south side" },
    { name: "Meath", note: "Including Navan, Ashbourne, Ratoath and Dunboyne" },
    { name: "Kildare", note: "Including Naas, Maynooth, Celbridge and Leixlip" },
    { name: "Wicklow", note: "Including Bray, Greystones and Wicklow town" },
    { name: "Towards Drogheda", note: "North along the coast through Swords, Balbriggan and Drogheda" },
  ],
} as const;

/**
 * Direct WhatsApp chat link. wa.me opens the WhatsApp app on phones and
 * WhatsApp Web / Desktop on computers, with the message pre-filled.
 */
export const whatsappUrl = (message: string = site.whatsapp.message) =>
  `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;

export const nav = [
  { label: "Services", href: "/services/", hasMenu: true },
  { label: "Projects", href: "/projects/" },
  { label: "About Us", href: "/about/" },
  { label: "Contact", href: "/contact/" },
] as const;
