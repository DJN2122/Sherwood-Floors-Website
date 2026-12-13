import type { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/Button";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import PhotoGallery from "@/components/PhotoGallery";
import { ArrowRight, WhatsApp } from "@/components/Icons";
import { galleries } from "@/data/images";
import { site, whatsappUrl } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Our Projects | Flooring Installations in Dublin | Sherwood Floors",
  description:
    "Browse real flooring installations by Sherwood Floors: laminate, LVT, engineered wood, herringbone, staircases and subfloor levelling in homes across Dublin and surrounding counties.",
  path: "/projects/",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our projects"
        title={<>Our work, <em>floor</em> by floor.</>}
        lead="Real Sherwood Floors installations, grouped by flooring type. Select any photograph to view it full screen."
        image="E8"
        imagePosition="50% 60%"
        crumbs={[{ label: "Projects" }]}
      >
        <div className="btn-row">
          <Button href={whatsappUrl()} variant="whatsapp" icon={<WhatsApp size={18} />}>WhatsApp Us</Button>
          <Button href={site.instagram.url} variant="outline-light">More on Instagram</Button>
        </div>
      </PageHero>

      <nav className="project-nav" aria-label="Jump to a flooring category">
        <ul className="container project-nav__list">
          {galleries.map((g) => (
            <li key={g.key}>
              <a href={`#${g.key}`} className="project-nav__link">
                {g.short} <span>{g.ids.length}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {galleries.map((g, i) => (
        <section
          key={g.key}
          id={g.key}
          className={`section section--compact ${i % 2 ? "section--cream" : "section--paper"} project-group`}
          aria-labelledby={`${g.key}-title`}
        >
          <div className="container">
            <header className="project-group__head" data-reveal>
              <div>
                <p className="eyebrow">{String(i + 1).padStart(2, "0")} · {g.ids.length} photographs</p>
                <h2 id={`${g.key}-title`} className="display-2">{g.title}</h2>
              </div>
              <div className="project-group__aside">
                <p>{g.text}</p>
                <Link href={`/services/${g.service}/`} className="text-link">
                  About this service <ArrowRight size={15} />
                </Link>
              </div>
            </header>
            <div data-reveal>
              <PhotoGallery ids={g.ids} label={`${g.title} photographs`} layout={g.ids.length <= 4 ? "collage" : "carousel"} />
            </div>
          </div>
        </section>
      ))}

      <CtaBand title="Like what you see?" image="L3" />
    </>
  );
}
