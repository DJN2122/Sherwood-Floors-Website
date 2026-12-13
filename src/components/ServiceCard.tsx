import Link from "next/link";
import type { Service } from "@/data/services";
import Photo from "./Photo";
import { ArrowRight } from "./Icons";

export default function ServiceCard({ service, sizes = "(min-width: 1100px) 33vw, (min-width: 640px) 50vw, 100vw" }: { service: Service; sizes?: string }) {
  return (
    <Link href={`/services/${service.slug}/`} className="service-card" data-reveal>
      <div className="service-card__media">
        <Photo id={service.cardImage} sizes={sizes} position="50% 65%" />
      </div>
      <div className="service-card__body">
        <span className="service-card__num">{service.number}</span>
        <h3 className="service-card__title">{service.name}</h3>
        <p className="service-card__text">{service.cardText}</p>
        <span className="text-link">Discover <ArrowRight size={15} /></span>
      </div>
    </Link>
  );
}
