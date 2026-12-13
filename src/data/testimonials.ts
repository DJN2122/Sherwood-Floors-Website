/**
 * Customer reviews shown in the homepage "Google Reviews" section.
 *
 * The entries below are PLACEHOLDERS for layout only. They are labelled as such on the
 * page, use grey (not gold) stars and carry no Google branding. Never publish invented reviews.
 *
 * To add a genuine review, copy it from the Google Business Profile and set:
 *   placeholder: false, source: "google", rating (1 to 5), name (as shown on Google), date, text.
 * Genuine Google reviews then display gold stars and the Google "G" mark automatically.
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
    name: "Sample review",
    date: "Herringbone · Dublin",
    rating: 5,
    text: "Beautiful herringbone hallway. Neat, tidy and finished on time. Couldn't be happier.",
  },
  {
    placeholder: true,
    source: "google",
    name: "Sample review",
    date: "LVT · Meath",
    rating: 5,
    text: "Great communication from start to finish. The levelling made a huge difference. The floor is perfect.",
  },
  {
    placeholder: true,
    source: "google",
    name: "Sample review",
    date: "Staircase · Kildare",
    rating: 5,
    text: "Our stairs look brand new. Real attention to detail on every step.",
  },
  {
    placeholder: true,
    source: "google",
    name: "Sample review",
    date: "Engineered oak · Wicklow",
    rating: 5,
    text: "Professional, friendly and spotless work. Would highly recommend Sherwood Floors.",
  },
];
