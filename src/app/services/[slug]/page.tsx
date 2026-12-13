import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Button from "@/components/Button";
import CtaBand from "@/components/CtaBand";
import Link from "next/link";
import Photo from "@/components/Photo";
import PhotoGallery from "@/components/PhotoGallery";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { getService, services } from "@/data/services";
import { site, whatsappUrl } from "@/data/site";
import { ArrowRight, WhatsApp } from "@/components/Icons";
import { pageMeta } from "@/lib/seo";
import { srcFor } from "@/components/Photo";
import { galleries, photo } from "@/data/images";

type Params = { slug: string };

export const dynamicParams = false;
export function generateStaticParams(): Params[] {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return pageMeta({ title: s.seoTitle, description: s.metaDescription, path: `/services/${s.slug}/`, image: srcFor(photo(s.heroImage), 1200) });
}

const ctaTitle: Record<string, string> = {
  "laminate-flooring": "Planning a new laminate floor?",
  "lvt-flooring": "Planning a new LVT floor?",
  "engineered-wood-flooring": "Planning an engineered wood floor?",
  "herringbone-flooring": "Ready for herringbone?",
  "staircase-flooring": "Ready to transform your staircase?",
  "subfloor-preparation": "Start with the right foundation.",
};

// Closing-band photo from outside the page's own gallery, so no photograph is repeated
const ctaImage: Record<string, string> = {
  "laminate-flooring": "LVT3",
  "lvt-flooring": "L4",
  "engineered-wood-flooring": "L6",
  "herringbone-flooring": "E2",
  "staircase-flooring": "L2",
  "subfloor-preparation": "LVT1",
};

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const others = services.filter((o) => o.slug !== s.slug);
  const gallery = galleries.find((g) => g.service === s.slug);
  const galleryKey = gallery?.key ?? "";
  // Skip the hero photograph in larger sets so it is not shown twice on the page
  const workIds = s.gallery.length > 4 ? s.gallery.filter((id) => id !== s.heroImage) : s.gallery;

  return (
    <>
      <PageHero
        eyebrow={`${s.number} · ${s.short}`}
        title={s.headline}
        lead={s.lead}
        image={s.heroImage}
        imagePosition="50% 68%"
        crumbs={[{ label: "Services", href: "/services/" }, { label: s.name }]}
      >
        <div className="btn-row">
          <Button href={whatsappUrl()} variant="whatsapp" icon={<WhatsApp size={18} />}>WhatsApp Us</Button>
          <Button href={site.phone.href} variant="outline-light">Call {site.phone.display}</Button>
        </div>
      </PageHero>

      {/* Introduction + options */}
      <section className="section section--paper">
        <div className="container service-intro">
          <div data-reveal>
            <p className="eyebrow">{s.name} in Dublin</p>
            <p className="service-intro__lead">{s.body[0]}</p>
            {s.body.slice(1).map((b, i) => <p key={i} className="muted">{b}</p>)}
          </div>
          <div data-reveal data-reveal-delay={1}>
            <h2 className="service-intro__heading">{s.optionsHeading}</h2>
            <ol className="option-list">
              {s.options.map((o) => (
                <li key={o.title}>
                  <h3>{o.title}</h3>
                  <p>{o.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Our work */}
      <section className="section section--cream" aria-labelledby="gallery-title">
        <div className="container">
          <div className="split-heading">
            <SectionHeading eyebrow="Our work" title={<span id="gallery-title">{s.short.replace(/s$/, "")} <em>projects</em></span>} />
            <div className="split-heading__aside" data-reveal>
              <p>Select any photograph to view it full screen.</p>
              <Link href={`/projects/#${galleryKey}`} className="text-link">See all projects <ArrowRight size={15} /></Link>
            </div>
          </div>
          <div data-reveal>
            <PhotoGallery ids={workIds} label={`${s.name} photographs`} layout={workIds.length <= 4 ? "collage" : "carousel"} />
          </div>
        </div>
      </section>

      {/* Benefits + good to know */}
      <section className="section section--forest">
        <div className="container service-why">
          <div>
            <SectionHeading eyebrow="Benefits" tone="light" title={<>Why choose <em>{s.short === "LVT" ? "LVT" : s.short.toLowerCase()}</em>?</>} />
            <div className="benefits benefits--2">
              {s.benefits.map((b, i) => (
                <div className="benefit" key={b.title} data-reveal data-reveal-delay={i % 2}>
                  <h3>{b.title}</h3>
                  <p>{b.text}</p>
                </div>
              ))}
            </div>
          </div>
          <aside className="good-to-know" aria-labelledby="gtk-title" data-reveal data-reveal-delay={1}>
            <h2 id="gtk-title">Good to know</h2>
            <ul>
              {s.considerations.map((c) => (
                <li key={c.title}>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* Other services */}
      <section className="section section--compact section--paper" aria-labelledby="other-title">
        <div className="container">
          <h2 id="other-title" className="other-services__title" data-reveal>Explore our other <em>flooring</em></h2>
          <ul className="other-services" data-reveal>
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/services/${o.slug}/`} className="other-service">
                  <span className="other-service__media"><Photo id={o.cardImage} sizes="(min-width: 960px) 18vw, 40vw" position="50% 65%" /></span>
                  <span className="other-service__name">{o.name} <ArrowRight size={14} /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title={ctaTitle[s.slug]} image={ctaImage[s.slug]} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: `${s.name} installation`,
          serviceType: s.name,
          description: s.metaDescription,
          url: `${site.url}/services/${s.slug}/`,
          provider: { "@id": `${site.url}/#business` },
          areaServed: ["Dublin", "Meath", "Kildare", "Wicklow", "Drogheda"],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
            { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services/` },
            { "@type": "ListItem", position: 3, name: s.name, item: `${site.url}/services/${s.slug}/` },
          ],
        }}
      />
    </>
  );
}
