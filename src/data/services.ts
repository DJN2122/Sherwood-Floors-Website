/**
 * Service page content. Each entry generates /services/<slug>/ and its cards
 * across the site. Photo ids refer to src/data/images.ts.
 * Keep copy short: one idea per sentence, UK English, no em or en dashes.
 */
export type Service = {
  slug: string;
  name: string; // full name, used in headings
  short: string; // compact label for menus/cards
  number: string;
  seoTitle: string;
  metaDescription: string;
  heroImage: string;
  cardImage: string;
  cardText: string;
  headline: string;
  lead: string;
  body: string[];
  options: { title: string; text: string }[];
  optionsHeading: string;
  benefits: { title: string; text: string }[];
  considerations: { title: string; text: string }[];
  gallery: string[];
};

export const services: Service[] = [
  {
    slug: "laminate-flooring",
    name: "Laminate Flooring",
    short: "Laminate",
    number: "01",
    seoTitle: "Laminate Flooring Dublin | Straight Plank & Herringbone Fitting",
    metaDescription:
      "Laminate flooring installation in Dublin, Meath, Kildare and Wicklow. Straight plank and herringbone laminate fitted with care by Sherwood Floors. Request a free quote.",
    heroImage: "LH3",
    cardImage: "L1",
    cardText: "Hard-wearing wood looks in straight plank or herringbone.",
    headline: "Laminate flooring, fitted to look its best.",
    lead: "The look of real timber, built for everyday family life.",
    body: [
      "We plan every layout around the room, then finish each door frame, threshold and skirting with care. Good preparation underneath keeps the joints tight and the floor solid.",
    ],
    optionsHeading: "Layouts we install",
    options: [
      { title: "Straight plank", text: "Long boards with staggered joints. Ideal for open-plan rooms and hallways." },
      { title: "Herringbone", text: "The classic zig-zag pattern, at a more accessible price than real wood." },
    ],
    benefits: [
      { title: "Durable", text: "Resists everyday scuffs and scratches." },
      { title: "Realistic finishes", text: "Convincing oak grain in every shade." },
      { title: "Easy to clean", text: "A sweep and a damp mop is all it needs." },
      { title: "Great value", text: "The look of timber for a smaller budget." },
    ],
    considerations: [
      { title: "Room use", text: "For bathrooms and utility rooms, LVT is usually the better choice." },
      { title: "A flat base", text: "We level any dips first, so the joints stay tight." },
      { title: "Transitions", text: "Thresholds between rooms are planned to be neat and safe." },
    ],
    gallery: ["L1", "L2", "L3", "L4", "L5", "L6", "LH1", "LH2", "LH4"],
  },
  {
    slug: "lvt-flooring",
    name: "LVT Flooring",
    short: "LVT",
    number: "02",
    seoTitle: "LVT Flooring Dublin | Luxury Vinyl Tile Installers",
    metaDescription:
      "Professional LVT (luxury vinyl tile) flooring installation in Dublin and surrounding counties. Straight plank and herringbone LVT fitted by Sherwood Floors. Free quotes.",
    heroImage: "LVT5",
    cardImage: "LVT4",
    cardText: "Warm, quiet and water-resistant, in plank or herringbone.",
    headline: "Luxury vinyl tile, laid with precision.",
    lead: "Comfortable, quiet and water-resistant. Ideal for kitchens, hallways and busy family spaces.",
    body: [
      "LVT is slim, so the subfloor beneath it matters. We assess every floor first and level it where needed, so the finish stays smooth for years.",
    ],
    optionsHeading: "Formats we install",
    options: [
      { title: "Straight plank", text: "Wood-effect planks for kitchens, living areas and hallways." },
      { title: "Herringbone", text: "The character of parquet with the practicality of vinyl." },
    ],
    benefits: [
      { title: "Water-resistant", text: "Ideal for kitchens and utility rooms." },
      { title: "Warm and quiet", text: "Softer underfoot than most hard floors." },
      { title: "Hard-wearing", text: "Copes with children, pets and commercial footfall." },
      { title: "Plenty of choice", text: "A wide range of wood tones and formats." },
    ],
    considerations: [
      { title: "A smooth subfloor", text: "Imperfections can show through, so preparation is key." },
      { title: "Underfloor heating", text: "Many LVT products are suitable. Just let us know when you ask for a quote." },
      { title: "Continuous flow", text: "LVT can run through every room for a seamless look." },
    ],
    gallery: ["LVT1", "LVT2", "LVT3", "LVT4", "LVT5"],
  },
  {
    slug: "engineered-wood-flooring",
    name: "Engineered Wood Flooring",
    short: "Engineered Wood",
    number: "03",
    seoTitle: "Engineered Wood Flooring Dublin | Herringbone, Chevron & Custom Designs",
    metaDescription:
      "Engineered wood flooring installers in Dublin. Straight plank, herringbone, chevron, custom designs, borders and inlays fitted by Sherwood Floors. Request a free quote.",
    heroImage: "E7",
    cardImage: "E9",
    cardText: "Real oak in wide planks, herringbone, chevron and bespoke designs.",
    headline: "Real wood, crafted for your home.",
    lead: "The warmth and character of genuine timber, with a stable, layered core.",
    body: [
      "From simple wide planks to herringbone, chevron, borders and inlays, we set out every floor from the centre of the room, so the pattern looks right as you walk in.",
    ],
    optionsHeading: "Designs we install",
    options: [
      { title: "Straight plank", text: "Wide or narrow boards in brushed, oiled or lacquered finishes." },
      { title: "Herringbone", text: "Blocks laid in the classic interlocking zig-zag." },
      { title: "Chevron", text: "Angled blocks that meet in a crisp, continuous point." },
      { title: "Custom designs", text: "Have a layout in mind? We will plan how to achieve it." },
      { title: "Borders and inlays", text: "Plank borders and inlays that frame a patterned floor." },
    ],
    benefits: [
      { title: "Genuine timber", text: "Natural grain and character that only real wood offers." },
      { title: "Stable construction", text: "A layered core that copes well with changing conditions." },
      { title: "Adds value", text: "A lasting feature that buyers and visitors notice." },
      { title: "Pattern potential", text: "Ideal for herringbone, chevron and bespoke designs." },
    ],
    considerations: [
      { title: "Installation method", text: "Glued or floated, depending on the product and subfloor." },
      { title: "Acclimatisation", text: "Timber needs time to settle in your home before fitting." },
      { title: "Patterned layouts", text: "These need extra planning and material, which we include in your quote." },
    ],
    gallery: ["E1", "E2", "E3", "E4", "E5", "E6", "E7", "E8", "E9"],
  },
  {
    slug: "herringbone-flooring",
    name: "Herringbone Flooring",
    short: "Herringbone",
    number: "04",
    seoTitle: "Herringbone Flooring Dublin | Specialist Herringbone Installers",
    metaDescription:
      "Specialist herringbone flooring installation in Dublin, Meath, Kildare and Wicklow, in engineered wood, laminate and LVT. See our herringbone projects and request a free quote.",
    heroImage: "E5",
    cardImage: "E7",
    cardText: "Our specialist pattern, in engineered wood, laminate or LVT.",
    headline: "Herringbone, set out with precision.",
    lead: "A pattern that opens up rooms, lengthens hallways and turns the floor into a feature.",
    body: [
      "Herringbone is only as good as its setting-out. We align the pattern with your main doorway and balance the cuts at every wall.",
    ],
    optionsHeading: "Herringbone in every material",
    options: [
      { title: "Engineered wood", text: "Real oak blocks for the most authentic finish." },
      { title: "Laminate", text: "The classic pattern in a durable, cost-effective format." },
      { title: "LVT", text: "Water-resistant and warm underfoot. Perfect for kitchens." },
      { title: "Bordered", text: "A plank border frames the pattern for a tailored finish." },
    ],
    benefits: [
      { title: "Timeless style", text: "A classic that still feels current." },
      { title: "More space", text: "The pattern leads the eye and opens up a room." },
      { title: "Any material", text: "Real wood, laminate or LVT to suit your budget." },
      { title: "A true focal point", text: "The floor itself becomes the feature." },
    ],
    considerations: [
      { title: "The centre line", text: "Set from the main view into the room, so the pattern looks right." },
      { title: "Extra material", text: "More cutting means a little more material is needed." },
      { title: "A flat base", text: "Short blocks show unevenness, so preparation is essential." },
    ],
    gallery: ["E7", "E3", "LH1", "E5", "LVT5", "E8", "LH2", "E6", "LVT2", "LH3", "LH4"],
  },
  {
    slug: "staircase-flooring",
    name: "Staircase Flooring",
    short: "Staircases",
    number: "05",
    seoTitle: "Staircase Flooring Dublin | Stair Cladding, Treads & Risers",
    metaDescription:
      "Staircase flooring installation in Dublin and surrounding counties. Stair treads and risers clad to match your floors by Sherwood Floors. Request a free quote.",
    heroImage: "S3",
    cardImage: "S2",
    cardText: "Treads and risers clad to match your floors.",
    headline: "Staircases that complete the picture.",
    lead: "Your staircase is the first thing guests see. We finish it to match, or complement, your new floors.",
    body: ["Every tread and riser is measured and cut individually, with consistent nosings and tight, clean joints."],
    optionsHeading: "Staircase finishes",
    options: [
      { title: "Fully clad", text: "Treads and risers finished in wood or a wood effect." },
      { title: "Painted risers", text: "Timber-effect treads paired with crisp white risers." },
      { title: "Matched to your floors", text: "Coordinated with your hallway and landing." },
    ],
    benefits: [
      { title: "A great first impression", text: "A finished staircase lifts the whole hallway." },
      { title: "A cohesive look", text: "Stairs and floors that flow together." },
      { title: "Easy to clean", text: "Far easier to maintain than worn carpet." },
      { title: "Made to measure", text: "Every step is fitted individually." },
    ],
    considerations: [
      { title: "Your existing staircase", text: "We check its condition and construction first." },
      { title: "Nosings and safety", text: "Consistent, secure nosings on every step." },
      { title: "Matching materials", text: "Planning stairs and floors together makes matching easier." },
    ],
    gallery: ["S1", "S2", "S3", "S4", "S5", "S6", "S7"],
  },
  {
    slug: "subfloor-preparation",
    name: "Subfloor Preparation & Levelling",
    short: "Subfloor Levelling",
    number: "06",
    seoTitle: "Subfloor Preparation & Floor Levelling Dublin | Self-Levelling",
    metaDescription:
      "Subfloor preparation and self-levelling in Dublin and surrounding counties. Sherwood Floors prepares a flat, sound base so your new floor looks and performs as it should.",
    heroImage: "SL3",
    cardImage: "SL2",
    cardText: "A flat, sound base for every floor we fit.",
    headline: "The foundation every great floor needs.",
    lead: "A floor is only as good as what lies beneath it.",
    body: [
      "Older concrete, patched screeds and extensions often leave dips and ridges. We prepare the subfloor and apply self-levelling compound where needed, so your new floor looks right and feels solid.",
    ],
    optionsHeading: "Why preparation matters",
    options: [
      { title: "No movement", text: "Prevents flexing, gaps and lifting at the joints." },
      { title: "No imperfections", text: "Bumps and hollows won't show through slim floors such as LVT." },
      { title: "Better adhesion", text: "Glued floors bond properly to a clean, flat surface." },
      { title: "Solid underfoot", text: "No hollow sounds, bounce or soft spots." },
    ],
    benefits: [
      { title: "Longer-lasting floors", text: "Good preparation protects your investment." },
      { title: "A better finish", text: "Straight lines, tight joints and true patterns." },
      { title: "Smooth transitions", text: "Rooms meet at a consistent height." },
      { title: "One team", text: "Preparation and fitting handled together." },
    ],
    considerations: [
      { title: "Drying time", text: "Levelling compound needs time to cure, and we plan for it." },
      { title: "Assessment first", text: "We check your subfloor before recommending anything." },
      { title: "Floor height", text: "Levelling can raise the floor slightly, so we plan doors and thresholds." },
    ],
    gallery: ["SL1", "SL2", "SL3"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
