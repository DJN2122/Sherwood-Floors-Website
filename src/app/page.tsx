import Link from "next/link";
import type { Metadata } from "next";
import Button from "@/components/Button";
import CtaBand from "@/components/CtaBand";
import Photo from "@/components/Photo";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import { ArrowRight, Check, Pin, WhatsApp } from "@/components/Icons";
import { services } from "@/data/services";
import { photo, categoryLabels } from "@/data/images";
import { site, whatsappUrl } from "@/data/site";
import GoogleReviews from "@/components/GoogleReviews";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Sherwood Floors | Flooring Installation Dublin, Meath, Kildare & Wicklow",
  description:
    "Premium flooring installation in Dublin and surrounding counties. Laminate, LVT, engineered wood, herringbone, staircases and subfloor levelling — 7 years’ experience, fully insured. Free quotes.",
  path: "/",
});

const featured = [
  { id: "E5", href: "/services/herringbone-flooring/" },
  { id: "S3", href: "/services/staircase-flooring/" },
  { id: "LVT2", href: "/services/lvt-flooring/" },
  { id: "E4", href: "/services/engineered-wood-flooring/" },
  { id: "L5", href: "/services/laminate-flooring/" },
  { id: "LH2", href: "/services/herringbone-flooring/" },
];

const reasons = [
  { title: "Attention to detail", text: "Accurate setting-out, careful cuts and tidy finishing at every door frame, threshold and skirting." },
  { title: "Quality workmanship", text: "Seven years of experience installing laminate, LVT, engineered wood, herringbone and staircases." },
  { title: "Customer service first", text: "Clear communication from the first call, and a finished floor that meets your expectations." },
  { title: "Fully insured", text: "Complete peace of mind for homeowners and businesses alike." },
  { title: "Domestic & commercial", text: "From a single hallway to larger commercial spaces, every project receives the same care." },
  { title: "Preparation done properly", text: "Subfloor preparation and levelling in-house, so your new floor starts on a sound foundation." },
];

export default function Home() {
  return (
    <>
      {/* ---------- Hero: full-screen photograph with dark overlay ---------- */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__bg" aria-hidden>
          <Photo id="LH3" priority sizes="100vw" position="50% 40%" alt="" />
        </div>
        <div className="container hero__content">
          <p className="hero__eyebrow">Sherwood Floors · Dublin &amp; surrounding counties</p>
          <h1 id="hero-title" className="hero__title">
            Premium flooring installation for homes and commercial spaces
          </h1>
          <p className="hero__lead">
            Specialists in laminate, LVT and engineered wood flooring. Quality workmanship, attention to detail and exceptional
            customer service across Dublin and surrounding counties.
          </p>
          <div className="btn-row hero__buttons">
            <Button href="/services/" variant="accent" arrow>Explore Our Flooring</Button>
            <Button href={whatsappUrl()} variant="outline-light" icon={<WhatsApp size={20} />}>WhatsApp Us</Button>
          </div>
          <ul className="hero__trust" aria-label="Why customers choose us">
            <li><Check size={16} /> {site.yearsExperience} years’ experience</li>
            <li><Check size={16} /> Fully insured</li>
            <li><Check size={16} /> Domestic &amp; commercial</li>
            <li><Check size={16} /> Wicklow to Drogheda</li>
          </ul>
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section className="section section--paper" aria-labelledby="services-title">
        <div className="container">
          <div className="split-heading">
            <SectionHeading
              eyebrow="Our flooring"
              title={<span id="services-title">Every floor, <em>expertly</em> installed.</span>}
            />
            <div className="split-heading__aside" data-reveal>
              <p>
                From hard-wearing laminate to real engineered oak laid in herringbone and chevron, we install the floors that suit
                the way you live — and prepare the foundations beneath them properly.
              </p>
              <Link href="/services/" className="text-link">All flooring services <ArrowRight size={15} /></Link>
            </div>
          </div>
          <div className="service-grid">
            {services.map((s) => <ServiceCard key={s.slug} service={s} />)}
          </div>
        </div>
      </section>

      {/* ---------- Featured projects ---------- */}
      <section className="section section--cream" aria-labelledby="projects-title">
        <div className="container">
          <div className="split-heading">
            <SectionHeading eyebrow="Recent installations" title={<span id="projects-title">Real floors, in <em>real homes</em>.</span>} />
            <div className="split-heading__aside" data-reveal>
              <p>Every photograph on this site is of our own work — homes and spaces across Dublin and the surrounding counties.</p>
              <Link href="/projects/" className="text-link">View our projects <ArrowRight size={15} /></Link>
            </div>
          </div>
          <div className="mosaic" data-reveal>
            {featured.map((f, i) => {
              const p = photo(f.id);
              return (
                <Link key={f.id} href={f.href} className="mosaic__item" aria-label={p.alt}>
                  <Photo id={f.id} sizes={i === 0 ? "(min-width: 960px) 42vw, 100vw" : "(min-width: 960px) 33vw, 50vw"} position="50% 65%" />
                  <span className="mosaic__label" aria-hidden>
                    <span>{categoryLabels[p.categories[p.categories.length - 1]]}</span>
                    <ArrowRight size={16} />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- About ---------- */}
      <section className="section section--paper" aria-labelledby="about-title">
        <div className="container split">
          <div className="split__media" data-reveal>
            <div className="collage">
              <div className="collage__main"><Photo id="S4" sizes="(min-width: 960px) 40vw, 90vw" position="50% 55%" /></div>
              <div className="collage__small"><Photo id="E1" sizes="(min-width: 960px) 20vw, 45vw" position="50% 75%" /></div>
              <p className="collage__badge"><strong>{site.yearsExperience}</strong>years in<br />the trade</p>
            </div>
          </div>
          <div className="split__text" data-reveal data-reveal-delay="1">
            <p className="eyebrow">About Sherwood Floors</p>
            <h2 id="about-title" className="display-2">A reputation built <em>one floor</em> at a time.</h2>
            <p className="lead" style={{ color: "var(--ink)" }}>
              Sherwood Floors has spent seven years earning the trust of homeowners and businesses through careful workmanship and
              genuinely good customer service.
            </p>
            <p>
              We take pride in the details most people never notice — until they are done badly. Every project is approached with
              care, from the first conversation to the final sweep, so the finished floor meets your expectations. We are fully
              insured and work on both domestic and commercial projects.
            </p>
            <div className="btn-row">
              <Button href="/about/" variant="outline" arrow>More about us</Button>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Why choose ---------- */}
      <section className="section section--forest" aria-labelledby="why-title">
        <div className="container">
          <SectionHeading
            eyebrow="Why choose Sherwood Floors"
            tone="light"
            title={<span id="why-title">The difference is in <em>the detail</em>.</span>}
            intro="A floor is something you live with every day. These are the standards we hold ourselves to on every job."
          />
          <ul className="points">
            {reasons.map((r, i) => (
              <li className="point" key={r.title} data-reveal data-reveal-delay={i % 3}>
                <span className="point__num">0{i + 1}</span>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Staircase feature ---------- */}
      <section className="section section--cream" aria-labelledby="stairs-title">
        <div className="container split split--reverse">
          <div className="split__media" data-reveal>
            <div className="collage collage--flip">
              <div className="collage__main"><Photo id="S7" sizes="(min-width: 960px) 40vw, 90vw" position="50% 70%" /></div>
              <div className="collage__small"><Photo id="S1" sizes="(min-width: 960px) 20vw, 45vw" /></div>
            </div>
          </div>
          <div className="split__text" data-reveal data-reveal-delay="1">
            <p className="eyebrow">Staircase flooring</p>
            <h2 id="stairs-title" className="display-2">Staircases that <em>complete</em> the picture.</h2>
            <p>
              The staircase is often the first thing you see when you walk into a home. We clad treads and risers to match or
              complement your new floors, measuring and fitting every step individually for crisp nosings and clean, tight joints.
            </p>
            <ul className="check-list">
              <li><Check size={18} /> Treads and risers measured and cut step by step</li>
              <li><Check size={18} /> Wood-effect or timber finishes, with painted or clad risers</li>
              <li><Check size={18} /> Coordinated with your hallway and landing floors</li>
            </ul>
            <div className="btn-row">
              <Button href="/services/staircase-flooring/" arrow>Staircase flooring</Button>
              <Button href="/projects/?category=stairs" variant="outline">See staircase projects</Button>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Subfloor feature ---------- */}
      <section className="section section--beige" aria-labelledby="subfloor-title">
        <div className="container split">
          <div className="split__text" data-reveal>
            <p className="eyebrow">Subfloor preparation &amp; levelling</p>
            <h2 id="subfloor-title" className="display-2">Great floors start <em>underneath</em>.</h2>
            <p>
              Uneven subfloors cause gaps, movement, hollow spots and imperfections that show through slimmer materials like LVT.
              We provide a complete subfloor preparation and levelling service so every floor we fit sits on a flat, sound
              foundation.
            </p>
            <div className="steps" style={{ ["--steps" as string]: 3 }}>
              <div className="step"><span className="step__num">01</span><h3>Assess</h3><p>We check the existing subfloor for dips, ridges and level changes.</p></div>
              <div className="step"><span className="step__num">02</span><h3>Prepare</h3><p>The base is cleaned and prepared ready for levelling.</p></div>
              <div className="step"><span className="step__num">03</span><h3>Level</h3><p>Self-levelling compound creates a smooth, even surface.</p></div>
            </div>
            <div className="btn-row">
              <Button href="/services/subfloor-preparation/" arrow>Subfloor levelling</Button>
            </div>
          </div>
          <div className="split__media" data-reveal data-reveal-delay="1">
            <div className="frame" style={{ aspectRatio: "4 / 5" }}>
              <Photo id="SL3" sizes="(min-width: 960px) 45vw, 100vw" position="50% 60%" />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Service areas ---------- */}
      <section className="section section--paper" aria-labelledby="areas-title">
        <div className="container areas">
          <div data-reveal>
            <p className="eyebrow">Service areas</p>
            <h2 id="areas-title" className="display-2" style={{ color: "var(--forest)", marginBottom: "1.5rem" }}>
              Flooring installers across <em>Dublin</em> &amp; beyond.
            </h2>
            <p className="muted">
              Sherwood Floors provides domestic and commercial flooring installation throughout Dublin and the surrounding
              counties — from Wicklow in the south, through Kildare and Meath, and north towards Drogheda.
            </p>
            <p className="muted">
              Whether you are renovating a family home in South Dublin, fitting out a new build in Meath or upgrading a
              commercial space in Kildare, we will be happy to talk through your project.
            </p>
            <div className="btn-row" style={{ marginTop: "2rem" }}>
              <Button href="/service-areas/" variant="outline" arrow>Our service areas</Button>
            </div>
          </div>
          <ul className="area-list" data-reveal data-reveal-delay="1">
            {site.areas.map((a, i) => (
              <li key={a.name}>
                <span className="area-list__num">0{i + 1}</span>
                <span className="area-list__name">{a.name}</span>
                <Pin size={20} />
                <span className="area-list__note">{a.note}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <GoogleReviews />

      <CtaBand image="LH1" />

    </>
  );
}
