/**
 * Customer reviews shown in the homepage "Google Reviews" section.
 *
 * The entries below are PLACEHOLDERS (placeholder: true). They are NOT published: the production
 * build only shows genuine reviews, and hides the whole section until at least one exists.
 * They appear only in local development (npm run dev), tagged "Dev preview only", to preview the layout.
 * Never set placeholder: false on invented text.
 *
 * To add a genuine review, copy it from the Google Business Profile and set:
 *   placeholder: false, source: "google", rating (1 to 5), name (as shown on Google), date, text.
 * The reviews carousel then appears on the live site automatically.
 */
export type Review = {
  placeholder: boolean;
  source: "google" | "other";
  name: string;
  date: string;
  rating: number;
  text: string;
  project?: string;
};

export const reviews: Review[] = [
  {
    placeholder: true,
    source: "google",
    name: "Placeholder name",
    date: "Herringbone · Dublin",
    rating: 5,
    text: "Beautiful herringbone hallway. Neat, tidy and finished on time. Couldn't be happier.",
  },
  {
    placeholder: true,
    source: "google",
    name: "Placeholder name",
    date: "LVT · Meath",
    rating: 5,
    text: "Great communication from start to finish. The levelling made a huge difference. The floor is perfect.",
  },
  {
    placeholder: true,
    source: "google",
    name: "Placeholder name",
    date: "Staircase · Kildare",
    rating: 5,
    text: "Our stairs look brand new. Real attention to detail on every step.",
  },
  {
    placeholder: true,
    source: "google",
    name: "Placeholder name",
    date: "Engineered oak · Wicklow",
    rating: 5,
    text: "Professional, friendly and spotless work. Would highly recommend Sherwood Floors.",
  },
];
