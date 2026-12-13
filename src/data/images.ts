import manifest from "./image-manifest.json";

/**
 * Catalogue of the project photographs in /images.
 * `src` matches the generated files in public/img/<folder>/<name>-<width>.webp
 * (created by scripts/optimize-images.mjs). To add a photo: drop it into the right
 * folder in /images, then add an entry here.
 */
export type Category = "laminate" | "lvt" | "engineered" | "herringbone" | "stairs" | "subfloor";

export type Photo = {
  id: string;
  src: keyof typeof manifest;
  alt: string;
  categories: Category[];
  width: number;
  height: number;
};

export const categoryLabels: Record<Category, string> = {
  laminate: "Laminate",
  lvt: "LVT",
  engineered: "Engineered Wood",
  herringbone: "Herringbone",
  stairs: "Staircases",
  subfloor: "Subfloor Levelling",
};

const raw: Omit<Photo, "width" | "height">[] = [
  // Engineered wood
  { id: "E1", src: "engineered/e1", categories: ["engineered"], alt: "Wide-plank engineered oak floor in a bright attic bedroom with sloped ceilings" },
  { id: "E2", src: "engineered/e2", categories: ["engineered"], alt: "Engineered oak planks in a living area, opening onto a herringbone hallway" },
  { id: "E3", src: "engineered/e3", categories: ["engineered", "herringbone"], alt: "Whitewashed engineered oak herringbone floor in an entrance hallway" },
  { id: "E4", src: "engineered/e4", categories: ["engineered"], alt: "Natural oak engineered wood planks in a sitting room with a teal feature wall" },
  { id: "E5", src: "engineered/e5", categories: ["engineered", "herringbone"], alt: "Light oak engineered herringbone running the length of a white hallway" },
  { id: "E6", src: "engineered/e6", categories: ["engineered", "herringbone"], alt: "Engineered oak herringbone flowing from a hallway into the adjoining rooms" },
  { id: "E7", src: "engineered/e7", categories: ["engineered", "herringbone"], alt: "Open-plan kitchen and dining room with a pale engineered oak herringbone floor" },
  { id: "E8", src: "engineered/e8", categories: ["engineered", "herringbone"], alt: "Engineered oak herringbone framed by a plank border along the skirting" },
  { id: "E9", src: "engineered/e9", categories: ["engineered"], alt: "Rustic engineered oak planks in a kitchen with a dark island and garden doors" },
  // Laminate
  { id: "L1", src: "laminate/l1", categories: ["laminate"], alt: "Light oak-effect laminate flooring in a large open-plan kitchen and living room" },
  { id: "L2", src: "laminate/l2", categories: ["laminate"], alt: "Warm brown oak-effect laminate in a hallway beside a carpeted staircase" },
  { id: "L3", src: "laminate/l3", categories: ["laminate"], alt: "Grey-brown laminate flooring flowing from a hallway into a modern kitchen" },
  { id: "L4", src: "laminate/l4", categories: ["laminate"], alt: "Honey oak laminate across a hallway and front living room" },
  { id: "L5", src: "laminate/l5", categories: ["laminate"], alt: "Golden oak laminate in a bright kitchen with French doors to the garden" },
  { id: "L6", src: "laminate/l6", categories: ["laminate"], alt: "Mid-oak laminate flooring in a bedroom with fitted wardrobes" },
  // Laminate herringbone
  { id: "LH1", src: "laminate-herringbone/lh1", categories: ["laminate", "herringbone"], alt: "Herringbone laminate in a white kitchen with a central island" },
  { id: "LH2", src: "laminate-herringbone/lh2", categories: ["laminate", "herringbone"], alt: "Herringbone laminate in a reception room leading through double doors to the kitchen" },
  { id: "LH3", src: "laminate-herringbone/lh3", categories: ["laminate", "herringbone"], alt: "Pale herringbone laminate in a vaulted garden room with a skylight" },
  { id: "LH4", src: "laminate-herringbone/lh4", categories: ["laminate", "herringbone"], alt: "Dark herringbone laminate across a panelled hallway and adjoining room" },
  // LVT
  { id: "LVT1", src: "lvt/lvt1", categories: ["lvt"], alt: "Dark oak-effect LVT planks in a spacious entrance hall and corridor" },
  { id: "LVT2", src: "lvt/lvt2", categories: ["lvt", "herringbone"], alt: "Oak-effect herringbone LVT in a hallway with a blue dado wall" },
  { id: "LVT3", src: "lvt/lvt3", categories: ["lvt"], alt: "Golden oak LVT planks in a hallway and adjoining bedroom" },
  { id: "LVT4", src: "lvt/lvt4", categories: ["lvt"], alt: "Oak-effect LVT running through an open-plan kitchen and living space" },
  { id: "LVT5", src: "lvt/lvt5", categories: ["lvt", "herringbone"], alt: "Mid-brown herringbone LVT in a kitchen and dining room" },
  // Subfloor
  { id: "SL1", src: "self-levelling/sl1", categories: ["subfloor"], alt: "Freshly poured self-levelling compound in a utility room" },
  { id: "SL2", src: "self-levelling/sl2", categories: ["subfloor"], alt: "Self-levelling screed poured through a hallway ahead of new flooring" },
  { id: "SL3", src: "self-levelling/sl3", categories: ["subfloor"], alt: "Smooth, glass-like self-levelled subfloor in a living room awaiting flooring" },
  // Stairs
  { id: "S1", src: "stairs/s1", categories: ["stairs"], alt: "Grey oak-effect stair treads with white risers above a herringbone floor" },
  { id: "S2", src: "stairs/s2", categories: ["stairs"], alt: "Oak-clad stair treads with a matching oak handrail" },
  { id: "S3", src: "stairs/s3", categories: ["stairs"], alt: "Oak-clad treads and risers on a straight staircase" },
  { id: "S4", src: "stairs/s4", categories: ["stairs"], alt: "Installer fitting oak cladding at the top of a staircase" },
  { id: "S5", src: "stairs/s5", categories: ["stairs"], alt: "Bare pine staircase before new treads and risers were fitted" },
  { id: "S6", src: "stairs/s6", categories: ["stairs"], alt: "Oak-effect stair treads seen from the landing, down to a herringbone hallway" },
  { id: "S7", src: "stairs/s7", categories: ["stairs"], alt: "Light oak treads with crisp white risers on a straight staircase" },
];

export const photos: Photo[] = raw.map((p) => ({ ...p, ...manifest[p.src] }));

const byId = new Map(photos.map((p) => [p.id, p]));
export function photo(id: string): Photo {
  const p = byId.get(id);
  if (!p) throw new Error(`Unknown photo id: ${id}`);
  return p;
}
export const photosFor = (ids: string[]) => ids.map(photo);

/**
 * Project galleries, one per image folder in /images. Every photograph appears in exactly
 * one gallery (the folder it lives in), so nothing is repeated on the Projects page.
 */
export type GalleryGroup = {
  key: string;
  title: string;
  short: string;
  folder: string;
  service: string;
  text: string;
  /** Representative photo used on category cards */
  cover: string;
  ids: string[];
};

const groupDefs: Omit<GalleryGroup, "ids">[] = [
  { key: "laminate", title: "Laminate Flooring", short: "Laminate", folder: "laminate", service: "laminate-flooring", cover: "L5", text: "Hard-wearing wood looks for kitchens, hallways and family rooms." },
  { key: "lvt", title: "LVT Flooring", short: "LVT", folder: "lvt", service: "lvt-flooring", cover: "LVT2", text: "Warm, quiet and water-resistant, in plank and herringbone formats." },
  { key: "engineered", title: "Engineered Wood Flooring", short: "Engineered Wood", folder: "engineered", service: "engineered-wood-flooring", cover: "E4", text: "Real oak in wide planks, herringbone and bordered designs." },
  { key: "herringbone", title: "Herringbone Flooring", short: "Herringbone", folder: "laminate-herringbone", service: "herringbone-flooring", cover: "LH2", text: "The classic pattern, set out precisely from the centre line." },
  { key: "stairs", title: "Staircase Flooring", short: "Staircases", folder: "stairs", service: "staircase-flooring", cover: "S7", text: "Treads and risers measured, cut and fitted step by step." },
  { key: "subfloor", title: "Subfloor Levelling", short: "Subfloor", folder: "self-levelling", service: "subfloor-preparation", cover: "SL3", text: "The flat, sound base that every floor we fit sits on." },
];

export const galleries: GalleryGroup[] = groupDefs.map((g) => ({
  ...g,
  ids: photos.filter((p) => p.src.startsWith(`${g.folder}/`)).map((p) => p.id),
}));
