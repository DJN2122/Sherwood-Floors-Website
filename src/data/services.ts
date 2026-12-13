/**
 * Service page content. Each entry generates /services/<slug>/ and its cards
 * across the site. Photo ids refer to src/data/images.ts.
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
  related: string[];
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
    cardText: "Hard-wearing, realistic wood looks in straight plank or herringbone — a smart choice for busy homes.",
    headline: "Laminate flooring, fitted to look its very best.",
    lead:
      "Modern laminate captures the grain and warmth of real timber while standing up to everyday family life. The difference between a good laminate floor and a great one is in the fitting.",
    body: [
      "We install laminate in hallways, living rooms, kitchens, bedrooms and open-plan spaces across Dublin and the surrounding counties. Whether you have chosen a pale Scandinavian oak or a rich, rustic plank, we plan the layout around the room — the direction of the light, the longest sight lines and the way one room flows into the next.",
      "Careful preparation underneath, the right underlay, accurate cuts around door frames and neat finishing at thresholds and skirting are what make laminate look considered rather than ‘just put down’. That is where we put our attention.",
    ],
    optionsHeading: "Laminate layouts we install",
    options: [
      {
        title: "Straight plank laminate",
        text: "The classic layout. Long boards laid in the direction that best suits the room, with staggered joints for a natural, random look — ideal for open-plan living and long hallways.",
      },
      {
        title: "Herringbone laminate",
        text: "The timeless zig-zag pattern at a more accessible price than real wood. Herringbone laminate adds character to hallways, kitchens and reception rooms, and needs precise setting-out to keep the pattern true.",
      },
    ],
    benefits: [
      { title: "Durable surface", text: "A tough wear layer resists everyday scuffs and scratches, which makes laminate well suited to hallways and family rooms." },
      { title: "Realistic finishes", text: "Today’s laminates reproduce oak grain, knots and textures convincingly, in every shade from limed white to smoked brown." },
      { title: "Easy to look after", text: "A sweep and a damp mop are usually all it needs to keep looking fresh." },
      { title: "Excellent value", text: "The look of timber flooring, including herringbone, for a more modest budget." },
    ],
    considerations: [
      { title: "Room use", text: "Laminate is not the best choice for areas that regularly get wet. For bathrooms and utility rooms we may suggest LVT instead." },
      { title: "Subfloor condition", text: "Click-fit laminate needs a flat base. Dips and humps are dealt with first so the joints stay tight and the floor feels solid." },
      { title: "Transitions", text: "We plan thresholds between rooms and different floor types so the changes are neat and safe underfoot." },
    ],
    gallery: ["L1", "L2", "L3", "L4", "L5", "L6", "LH1", "LH2", "LH4"],
    related: ["lvt-flooring", "herringbone-flooring", "staircase-flooring"],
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
    cardText: "Luxury vinyl tile: warm, quiet and water-resistant, in plank or herringbone formats.",
    headline: "Luxury vinyl tile, laid with precision.",
    lead:
      "LVT is one of the most versatile floors you can choose — comfortable underfoot, quiet, and highly resistant to water. It suits kitchens, hallways and family spaces where a floor needs to work hard and still look beautiful.",
    body: [
      "Luxury vinyl tile reproduces the look of natural wood with remarkable detail. Because it is so slim and flexible, the quality of the finished floor depends heavily on what lies beneath it — any unevenness in the subfloor can show through over time.",
      "That is why every LVT project starts with an honest assessment of the subfloor. Where needed we prepare and level the base before installation, then set out the floor so the planks or herringbone pattern run cleanly through each room.",
    ],
    optionsHeading: "LVT formats we install",
    options: [
      {
        title: "Straight plank LVT",
        text: "Wood-effect planks laid in a natural, staggered pattern. A practical and elegant choice for open-plan kitchens, living areas and hallways.",
      },
      {
        title: "Herringbone LVT",
        text: "The character of a parquet floor with the practicality of vinyl. Herringbone LVT is a favourite for kitchens and entrance halls where style and resilience both matter.",
      },
    ],
    benefits: [
      { title: "Water-resistant", text: "A practical choice for kitchens, utility rooms and other areas prone to spills." },
      { title: "Warm and quiet", text: "Softer and quieter underfoot than many hard floors, and comfortable to live with." },
      { title: "Hard-wearing", text: "A protective wear layer helps LVT cope with busy households, pets and commercial footfall." },
      { title: "Design freedom", text: "Available in a wide range of wood tones and formats, including herringbone." },
    ],
    considerations: [
      { title: "A smooth subfloor is essential", text: "LVT is thin, so imperfections in the base can telegraph through. Proper preparation and levelling makes all the difference." },
      { title: "Underfloor heating", text: "Many LVT products work well with underfloor heating. Let us know at the quoting stage so we can plan accordingly." },
      { title: "Continuous flow", text: "Because LVT suits most rooms, it can run through kitchens, hallways and living areas for a seamless look." },
    ],
    gallery: ["LVT1", "LVT2", "LVT3", "LVT4", "LVT5"],
    related: ["subfloor-preparation", "laminate-flooring", "herringbone-flooring"],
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
    cardText: "Real timber with a stable core — from wide planks to herringbone, chevron, borders and inlays.",
    headline: "Real wood, crafted into your home.",
    lead:
      "Engineered wood brings the depth, texture and warmth of genuine timber with a stable, layered construction. It is our most versatile material — from simple wide planks to intricate patterns, borders and inlays.",
    body: [
      "Every engineered board has a real hardwood top layer, so no two floors look quite alike. Knots, grain and colour variation give it a character that only real wood can deliver, and it only gets better with time.",
      "Patterned and bespoke engineered floors demand careful planning. We set out the floor from the centre lines of the room, align patterns with doorways and focal points, and finish edges with borders where the design calls for it. The result is a floor that looks as if it was designed for the room — because it was.",
    ],
    optionsHeading: "Engineered wood designs",
    options: [
      { title: "Straight plank", text: "Wide or narrow boards in natural, brushed, oiled or lacquered finishes — calm, timeless and endlessly adaptable." },
      { title: "Herringbone", text: "Blocks laid in the classic interlocking zig-zag. A statement in hallways and open-plan rooms alike." },
      { title: "Chevron", text: "Angled blocks meet in a crisp, continuous point, creating a sleek, directional pattern with a contemporary edge." },
      { title: "Custom designs", text: "Have a layout in mind? We will talk it through with you and plan how best to achieve it in your space." },
      { title: "Borders & inlays", text: "Plank borders frame a patterned floor along the walls, while inlays add detail at thresholds and focal points." },
    ],
    benefits: [
      { title: "Genuine timber", text: "A real hardwood surface with natural grain and character that laminates and vinyls imitate." },
      { title: "Stable construction", text: "The layered core makes engineered wood more dimensionally stable than solid wood in many settings." },
      { title: "Adds value", text: "A well-fitted real wood floor is a lasting feature that buyers and visitors notice." },
      { title: "Pattern potential", text: "Ideal for herringbone, chevron and bespoke designs with borders and inlays." },
    ],
    considerations: [
      { title: "Installation method", text: "Depending on the product and subfloor, engineered wood may be glued down or floated. We recommend the right method for your room." },
      { title: "Acclimatisation", text: "Timber is a natural material and should be allowed to settle to the conditions of your home before fitting." },
      { title: "Pattern layout", text: "Herringbone, chevron and bordered designs need extra planning time and material allowance, which we account for in your quote." },
    ],
    gallery: ["E1", "E2", "E3", "E4", "E5", "E6", "E7", "E8", "E9"],
    related: ["herringbone-flooring", "staircase-flooring", "subfloor-preparation"],
  },
  {
    slug: "herringbone-flooring",
    name: "Herringbone Flooring",
    short: "Herringbone",
    number: "04",
    seoTitle: "Herringbone Flooring Dublin | Specialist Herringbone Installers",
    metaDescription:
      "Specialist herringbone flooring installation in Dublin, Meath, Kildare and Wicklow — in engineered wood, laminate and LVT. See our herringbone projects and request a free quote.",
    heroImage: "E5",
    cardImage: "E7",
    cardText: "Our specialist pattern — set out precisely in engineered wood, laminate or LVT.",
    headline: "Herringbone, set out with precision.",
    lead:
      "Few floors have the presence of herringbone. Its interlocking pattern draws the eye down a hallway, widens a room and adds a sense of craftsmanship to any interior. It is also the layout that most rewards an experienced installer.",
    body: [
      "A herringbone floor is only as good as its setting-out. The centre line has to be true, the pattern has to align with the main doorway or focal point, and the cuts at every wall must be balanced. Small errors at the start become very visible by the far side of the room.",
      "We install herringbone in engineered wood, laminate and LVT, so you can choose the look you love at a budget that suits the project. Where a framed finish is wanted, a plank border around the room gives the pattern a crisp, architectural edge.",
    ],
    optionsHeading: "Herringbone in every material",
    options: [
      { title: "Engineered wood herringbone", text: "Real oak blocks with natural variation — the most authentic and luxurious herringbone finish." },
      { title: "Laminate herringbone", text: "The classic pattern in a durable, cost-effective format with convincing timber detail." },
      { title: "LVT herringbone", text: "Water-resistant and warm underfoot — perfect for herringbone kitchens and entrance halls." },
      { title: "Bordered herringbone", text: "A plank border frames the pattern along the walls for a tailored, finished look." },
    ],
    benefits: [
      { title: "Timeless style", text: "A pattern that has graced fine interiors for centuries and still feels current." },
      { title: "Makes rooms feel larger", text: "The directional pattern leads the eye, lengthening hallways and opening up rooms." },
      { title: "Works in any material", text: "Choose real wood, laminate or LVT to suit the room and your budget." },
      { title: "A true focal point", text: "Herringbone turns the floor itself into a design feature." },
    ],
    considerations: [
      { title: "Planning the centre line", text: "We set the pattern from the main view into the room so it reads perfectly as you walk in." },
      { title: "Material allowance", text: "Herringbone involves more cutting than straight plank, so a little more material is needed." },
      { title: "A flat base", text: "Short blocks show any unevenness, so subfloor preparation is especially important." },
    ],
    gallery: ["E7", "E3", "LH1", "E5", "LVT5", "E8", "LH2", "E6", "LVT2", "LH3", "LH4"],
    related: ["engineered-wood-flooring", "laminate-flooring", "lvt-flooring"],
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
    cardText: "Treads and risers clad to match your floors, finished with clean, precise detailing.",
    headline: "Staircases that complete the picture.",
    lead:
      "Your staircase is often the first thing people see when they step inside. Finishing it to match — or beautifully complement — your new floors ties the whole home together.",
    body: [
      "Staircase flooring is detailed, exacting work. Each tread and riser is measured and cut individually, because no two steps in a staircase are ever quite the same. The nosing on every step must be consistent and secure, and the joints against the stringers need to be tight and clean.",
      "We transform tired carpeted or bare timber staircases with wood-effect and timber finishes, choosing a combination of treads and risers that suits your hallway. Matching the stairs to the floor below creates a continuous, considered look throughout the home.",
    ],
    optionsHeading: "Staircase finishes",
    options: [
      { title: "Fully clad treads and risers", text: "Both the treads and the risers are finished in wood or a wood-effect material for a warm, continuous look." },
      { title: "Wood treads with painted risers", text: "Timber-effect treads paired with crisp white risers — a bright, classic combination that suits many hallways." },
      { title: "Matched to your floors", text: "We coordinate the staircase finish with your hallway and landing floors so everything flows together." },
    ],
    benefits: [
      { title: "A striking first impression", text: "A finished staircase lifts the whole entrance hall." },
      { title: "Cohesive design", text: "Stairs that match your floors make the home feel joined-up and complete." },
      { title: "Easy to keep clean", text: "Hard stair finishes are far easier to maintain than worn carpet." },
      { title: "Made to measure", text: "Every step is measured and fitted individually for a precise result." },
    ],
    considerations: [
      { title: "The existing staircase", text: "We look at the condition and construction of your stairs to plan the right approach." },
      { title: "Nosings and safety", text: "Consistent, secure nosings are essential for a staircase that looks good and is safe to use." },
      { title: "Coordinating materials", text: "Planning the stairs alongside your floors makes it easier to achieve a perfect match." },
    ],
    gallery: ["S1", "S2", "S3", "S4", "S5", "S6", "S7"],
    related: ["laminate-flooring", "engineered-wood-flooring", "herringbone-flooring"],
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
    cardText: "A properly prepared, level foundation — the part you never see, and the part that matters most.",
    headline: "The foundation every great floor needs.",
    lead:
      "The finished floor is only as good as what lies beneath it. We provide a complete subfloor preparation and levelling service, so your new flooring has a flat, sound base before installation begins.",
    body: [
      "Most subfloors are not as flat as they look. Older concrete, patched screeds, extensions joining original floors, and areas where old flooring has been lifted can all leave dips, ridges and level changes. Lay a new floor straight over them and the problems soon show.",
      "We assess the subfloor, carry out the necessary preparation and, where needed, apply a self-levelling compound to create a smooth, even surface. It is careful, unglamorous work — and it is the reason the floors we install look right and feel solid for years.",
    ],
    optionsHeading: "Why subfloor preparation matters",
    options: [
      { title: "Prevents movement and gaps", text: "Click-fit floors on an uneven base can flex, which strains the joints and can lead to gaps or lifting." },
      { title: "Stops imperfections showing through", text: "Slim materials such as LVT can reveal bumps and hollows in the base beneath them." },
      { title: "Better adhesion", text: "Glued-down floors need a clean, flat and sound surface to bond properly." },
      { title: "A floor that feels solid", text: "A level base means no hollow sounds, bounce or ‘soft spots’ underfoot." },
    ],
    benefits: [
      { title: "Longer-lasting floors", text: "Good preparation protects your investment in new flooring." },
      { title: "A better finish", text: "Straight lines, tight joints and patterns that stay true." },
      { title: "Smooth transitions", text: "Levelling helps neighbouring rooms meet at a consistent height." },
      { title: "One team, start to finish", text: "Preparation and installation handled together, so nothing falls between trades." },
    ],
    considerations: [
      { title: "Drying time", text: "Levelling compounds need time to cure before flooring is fitted. We build this into the project schedule." },
      { title: "Assessment first", text: "Every subfloor is different, so we check yours before recommending what is needed." },
      { title: "Planning ahead", text: "Levelling can slightly raise floor height, which we consider at doors and thresholds." },
    ],
    gallery: ["SL1", "SL2", "SL3"],
    related: ["lvt-flooring", "engineered-wood-flooring", "laminate-flooring"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
