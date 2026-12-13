import Link from "next/link";
import { galleries } from "@/data/images";
import Carousel from "./Carousel";
import Photo from "./Photo";
import { ArrowRight } from "./Icons";

/** Auto-playing carousel of flooring categories, each linking to its gallery on the Projects page. */
export default function CategoryCarousel({ keys = ["laminate", "lvt", "engineered", "herringbone", "stairs"] }: { keys?: string[] }) {
  const groups = keys.map((k) => galleries.find((g) => g.key === k)!).filter(Boolean);
  return (
    <Carousel label="Flooring categories" variant="cards">
      {groups.map((g) => (
        <Link key={g.key} href={`/projects/#${g.key}`} className="cat-card">
          <Photo id={g.cover} sizes="(min-width: 1180px) 420px, (min-width: 700px) 48vw, 82vw" position="50% 62%" />
          <span className="cat-card__body">
            <span className="cat-card__count">{g.ids.length} photographs</span>
            <span className="cat-card__title">{g.title}</span>
            <span className="cat-card__link">
              View gallery <ArrowRight size={15} />
            </span>
          </span>
        </Link>
      ))}
    </Carousel>
  );
}
