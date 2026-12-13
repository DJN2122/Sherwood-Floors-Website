import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Button from "@/components/Button";
import CtaBand from "@/components/CtaBand";
import Gallery from "@/components/Gallery";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import { getService, services } from "@/data/services";
import { site, whatsappUrl } from "@/data/site";
import { WhatsApp } from "@/components/Icons";
import { pageMeta } from "@/lib/seo";
import { srcFor } from "@/components/Photo";
import { photo } from "@/data/images";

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

// Most relevant gallery filter for each page
const projectFilter: Record<string, string> = {
  "laminate-flooring": "laminate",
  "lvt-flooring": "lvt",
  "engineered-wood-flooring": "engineered",
  "herringbone-flooring": "herringbone",
  "staircase-flooring": "stairs",
  "subfloor-preparation": "subfloor",
};

const ctaTitle: Record<string, string> = {
  "laminate-flooring": "Planning a new laminate floor?",
  "lvt-flooring": "Planning a new LVT floor?",
  "engineered-wood-flooring": "Planning an engineered wood floor?",
  "herringbone-flooring": "Ready for herringbone?",
  "staircase-flooring": "Ready to transform your staircase?",
  "subfloor-preparation": "Start with the right foundation.",
};

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const related = s.related.map((r) => getService(r)!).filter(Boolean);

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

      {/* Introduction */}
      <section className="section section--paper">
        <div className="container intro-grid">
          <div data-reveal>
            <p className="eyebrow">{s.name} in Dublin</p>
            <p className="lead">{s.body[0]}</p>
          </div>
          <div className="intro-grid__body" data-reveal data-reveal-delay={1}>
            {s.body.slice(1).map((b, i) => <p key={i}>{b}</p>)}
            <p>
              We install {s.name.toLowerCase()} for domestic and commercial customers throughout Dublin, Meath, Kildare and
              Wicklow, and north towards Drogheda.
            </p>
          </div>
        </div>
      </section>

      {/* Options */}
      <section className="section section--cream">
        <div className="container">
          <SectionHeading eyebrow="Options" title={s.optionsHeading} />
          <ul className="options">
            {s.options.map((o, i) => (
              <li className="option" key={o.title} data-reveal data-reveal-delay={i % 3}>
                <span className="option__num">0{i + 1}</span>
                <h3>{o.title}</h3>
                <p>{o.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Gallery */}
      <section className="section section--paper" aria-labelledby="gallery-title">
        <div className="container">
          <div className="split-heading">
            <SectionHeading eyebrow="Our work" title={<span id="gallery-title">{s.short} projects</span>} />
            <div className="split-heading__aside" data-reveal>
              <p>A selection of {s.name.toLowerCase()} installed by Sherwood Floors. Select any photograph to view it larger.</p>
              <Button href={`/projects/?category=${projectFilter[s.slug]}`} variant="outline" arrow>See all projects</Button>
            </div>
          </div>
          <Gallery ids={s.gallery} columns={3} label={`${s.name} photographs`} />
        </div>
      </section>

      {/* Benefits */}
      <section className="section section--forest">
        <div className="container">
          <SectionHeading eyebrow="Benefits" tone="light" title={<>Why choose <em>{s.short === "LVT" ? "LVT" : s.short.toLowerCase()}</em>?</>} />
          <div className="benefits">
            {s.benefits.map((b, i) => (
              <div className="benefit" key={b.title} data-reveal data-reveal-delay={i}>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Considerations */}
      <section className="section section--paper">
        <div className="container considerations">
          <div data-reveal>
            <p className="eyebrow">Key considerations</p>
            <h2 className="display-2" style={{ color: "var(--forest)", marginBottom: "1.25rem" }}>Good to know before you <em>begin</em>.</h2>
            <p className="muted">Every space is different. We’ll talk you through these points when we discuss your project.</p>
          </div>
          <ul className="consider-list" data-reveal data-reveal-delay={1}>
            {s.considerations.map((c) => (
              <li key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Related */}
      <section className="section section--cream" aria-labelledby="related-title">
        <div className="container">
          <SectionHeading eyebrow="Related services" title={<span id="related-title">You may also <em>consider</em></span>} />
          <div className="service-grid">
            {related.map((r) => <ServiceCard key={r.slug} service={r} />)}
          </div>
        </div>
      </section>

      <CtaBand title={ctaTitle[s.slug]} image={[...s.gallery].reverse().find((id) => id !== s.heroImage && id !== s.cardImage)} />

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
