import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import Photo from "@/components/Photo";
import SectionHeading from "@/components/SectionHeading";
import { ArrowRight } from "@/components/Icons";
import { photo } from "@/data/images";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "About Sherwood Floors | Flooring Installers Dublin",
  description:
    "Sherwood Floors has provided professional flooring installation for seven years. Fully insured, domestic and commercial, serving Dublin, Meath, Kildare and Wicklow.",
  path: "/about/",
});

const values = [
  { title: "Experience", text: "Seven years installing laminate, LVT, engineered wood, herringbone and staircases." },
  { title: "Professionalism", text: "We turn up when we say we will, communicate clearly and respect your home." },
  { title: "Attention to detail", text: "Balanced cuts, true patterns, neat thresholds and tidy edges." },
  { title: "Customer satisfaction", text: "Every project is approached with care, so the finished floor meets your expectations." },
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
              For seven years, Sherwood Floors has installed floors for homeowners and businesses across Dublin and the
              surrounding counties.
            </p>
            <p>
              Our reputation has been built one project at a time. The details that matter most are often the ones you never
              notice when they are done properly: a level base, a pattern that runs true, a clean cut around a door frame. We
              listen, give honest advice and look after every customer.
            </p>
          </div>
          <div className="split__media" data-reveal data-reveal-delay={1}>
            <div className="collage collage--flip">
              <div className="collage__main"><Photo id="S4" sizes="(min-width: 960px) 40vw, 90vw" position="50% 55%" /></div>
              <div className="collage__small"><Photo id="E8" sizes="(min-width: 960px) 20vw, 45vw" /></div>
            </div>
          </div>
        </div>
        <div className="container">
          <div className="stat-row spacer-top" data-reveal>
            <div className="stat"><strong>{site.yearsExperience}</strong><span>Years’ experience</span></div>
            <div className="stat"><strong>6</strong><span>Specialist services</span></div>
            <div className="stat"><strong>5</strong><span>Counties &amp; regions served</span></div>
            <div className="stat"><strong>100%</strong><span>Fully insured</span></div>
          </div>
        </div>
      </section>

      <section className="section section--forest" aria-labelledby="values-title">
        <div className="container">
          <SectionHeading eyebrow="What we stand for" tone="light" title={<span id="values-title">The way we <em>work</em>.</span>} />
          <ul className="points points--4">
            {values.map((v, i) => (
              <li className="point" key={v.title} data-reveal data-reveal-delay={i % 4}>
                <span className="point__num">0{i + 1}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--compact section--paper" aria-labelledby="work-title">
        <div className="container">
          <div className="split-heading">
            <SectionHeading eyebrow="Our work" title={<span id="work-title">Seen <em>underfoot</em>.</span>} />
            <div className="split-heading__aside" data-reveal>
              <p>A few recent floors. Every photograph is of our own work.</p>
              <Link href="/projects/" className="text-link">See all projects <ArrowRight size={15} /></Link>
            </div>
          </div>
          <div className="photo-strip" data-reveal>
            {["LH4", "L3", "E6", "LVT3"].map((id) => (
              <Link key={id} href="/projects/" className="frame photo-strip__item" aria-label={`See our projects: ${photo(id).alt}`}>
                <Photo id={id} sizes="(min-width: 960px) 25vw, 50vw" position="50% 62%" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand image="E4" />
    </>
  );
}
