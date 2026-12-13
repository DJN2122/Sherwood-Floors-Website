import type { Metadata } from "next";
import Button from "@/components/Button";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import Photo from "@/components/Photo";
import SectionHeading from "@/components/SectionHeading";
import { FullLogo } from "@/components/Logo";
import { Check } from "@/components/Icons";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "About Sherwood Floors | Flooring Installers Dublin",
  description:
    "Sherwood Floors has provided professional flooring installation for seven years. Fully insured, domestic and commercial, serving Dublin, Meath, Kildare and Wicklow.",
  path: "/about/",
});

const values = [
  { title: "Experience", text: "Seven years installing laminate, LVT, engineered wood, herringbone and staircase flooring, with the know-how that only comes from doing it day in, day out." },
  { title: "Professionalism", text: "We turn up when we say we will, communicate clearly and treat your home or business with respect." },
  { title: "Attention to detail", text: "Balanced cuts, true patterns, neat thresholds and tidy edges — the small things that make a floor look exceptional." },
  { title: "Customer satisfaction", text: "Every project is approached with care so the finished floor meets your expectations. That is how our reputation has grown." },
  { title: "Fully insured", text: "Sherwood Floors is fully insured, giving homeowners and businesses complete peace of mind." },
  { title: "Domestic & commercial", text: "From a single room to a whole house or a commercial premises, every job gets the same standard of workmanship." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={<>Seven years of floors, fitted with <em>pride</em>.</>}
        lead="Sherwood Floors is a Dublin flooring installation company built on attention to detail, quality workmanship and excellent customer service."
        image="S2"
        imagePosition="50% 55%"
        crumbs={[{ label: "About Us" }]}
      />

      <section className="section section--paper">
        <div className="container split">
          <div className="split__text" data-reveal>
            <p className="eyebrow">Our story</p>
            <h2 className="display-2">Built on <em>reputation</em>, not shortcuts.</h2>
            <p className="lead" style={{ color: "var(--ink)" }}>
              For seven years, Sherwood Floors has been installing floors for homeowners and businesses across Dublin and the
              surrounding counties.
            </p>
            <p>
              Our reputation has been built the traditional way — one project at a time, through careful workmanship and by
              looking after our customers. Many of the details that matter most in flooring are the ones you never notice when
              they are done properly: a level base, a pattern that runs true, a clean cut around a door frame, a staircase nosing
              that lines up perfectly.
            </p>
            <p>
              Customer service is at the heart of how we work. We listen to what you want, give honest advice about what will
              work best in your space, and approach every job with care so that the finished result meets your expectations.
            </p>
            <ul className="check-list">
              <li><Check size={18} /> {site.yearsExperience} years of flooring experience</li>
              <li><Check size={18} /> Fully insured</li>
              <li><Check size={18} /> Domestic and commercial projects</li>
              <li><Check size={18} /> Dublin, Meath, Kildare, Wicklow and towards Drogheda</li>
            </ul>
          </div>
          <div className="split__media" data-reveal data-reveal-delay={1}>
            <div className="collage collage--flip">
              <div className="collage__main"><Photo id="S4" sizes="(min-width: 960px) 40vw, 90vw" position="50% 55%" /></div>
              <div className="collage__small"><Photo id="E8" sizes="(min-width: 960px) 20vw, 45vw" /></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tight section--paper" aria-label="At a glance">
        <div className="container">
          <div className="stat-row" data-reveal>
            <div className="stat"><strong>{site.yearsExperience}</strong><span>Years’ experience</span></div>
            <div className="stat"><strong>6</strong><span>Specialist services</span></div>
            <div className="stat"><strong>5</strong><span>Counties &amp; regions served</span></div>
            <div className="stat"><strong>100%</strong><span>Fully insured</span></div>
          </div>
        </div>
      </section>

      <section className="section section--forest">
        <div className="container">
          <SectionHeading eyebrow="What we stand for" tone="light" title={<>The way we <em>work</em>.</>} />
          <ul className="points">
            {values.map((v, i) => (
              <li className="point" key={v.title} data-reveal data-reveal-delay={i % 3}>
                <span className="point__num">0{i + 1}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container quote-block" data-reveal>
          <FullLogo className="about-logo" />
          <p>“Every project is approached with care, ensuring the finished result meets our customers’ expectations.”</p>
          <div className="btn-row spacer-top" style={{ justifyContent: "center" }}>
            <Button href="/projects/" arrow>See our projects</Button>
            <Button href="/services/" variant="outline">Our services</Button>
          </div>
        </div>
      </section>

      <CtaBand image="E4" />
    </>
  );
}
