import Link from "next/link";
import type { Metadata } from "next";
import Button from "@/components/Button";
import CtaBand from "@/components/CtaBand";
import Photo from "@/components/Photo";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import { ArrowRight, Check, WhatsApp } from "@/components/Icons";
import CategoryCarousel from "@/components/CategoryCarousel";
import { services } from "@/data/services";
import { site, whatsappUrl } from "@/data/site";
import GoogleReviews from "@/components/GoogleReviews";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Sherwood Floors | Flooring Installation Dublin, Meath, Kildare & Wicklow",
  description:
    "Premium flooring installation in Dublin and surrounding counties. Laminate, LVT, engineered wood, herringbone, staircases and subfloor levelling. 7 years’ experience, fully insured. Free quotes.",
  path: "/",
});

const values = [
  { title: "Attention to detail", text: "Accurate setting-out, careful cuts and tidy finishing at every threshold." },
  { title: "Quality workmanship", text: "Preparation done properly, so every floor starts on a sound base." },
  { title: "Customer service first", text: "Clear communication from the first message to the finished floor." },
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
              <p>From hard-wearing laminate to real oak herringbone, we install the floors that suit the way you live.</p>
              <Link href="/services/" className="text-link">All flooring services <ArrowRight size={15} /></Link>
            </div>
          </div>
          <div className="service-grid">
            {services.map((s) => <ServiceCard key={s.slug} service={s} />)}
          </div>
        </div>
      </section>

      {/* ---------- Recent installations: auto-playing category carousel ---------- */}
      <section className="section section--cream" aria-labelledby="projects-title">
        <div className="container">
          <div className="split-heading">
            <SectionHeading eyebrow="Recent installations" title={<span id="projects-title">Real floors, in <em>real homes</em>.</span>} />
            <div className="split-heading__aside" data-reveal>
              <p>Every photograph is of our own work. Choose a category to see the full gallery.</p>
              <Link href="/projects/" className="text-link">All projects <ArrowRight size={15} /></Link>
            </div>
          </div>
          <div data-reveal>
            <CategoryCarousel />
          </div>
        </div>
      </section>

      {/* ---------- About (short) ---------- */}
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
            <p>
              We take pride in the details most people never notice, until they are done badly. Every project is approached with
              care, from the first conversation to the final sweep.
            </p>
            <ul className="value-list">
              {values.map((v) => (
                <li key={v.title}>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </li>
              ))}
            </ul>
            <div className="btn-row">
              <Button href="/about/" variant="outline" arrow>More about us</Button>
            </div>
          </div>
        </div>
      </section>

      <GoogleReviews />

      <CtaBand image="LH1" />
    </>
  );
}
