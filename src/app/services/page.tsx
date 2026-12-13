import type { Metadata } from "next";
import Button from "@/components/Button";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import Photo from "@/components/Photo";
import SectionHeading from "@/components/SectionHeading";
import { services } from "@/data/services";
import { whatsappUrl } from "@/data/site";
import { WhatsApp } from "@/components/Icons";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Flooring Services Dublin | Laminate, LVT, Engineered Wood & Herringbone",
  description:
    "Flooring installation services in Dublin, Meath, Kildare and Wicklow: laminate, LVT, engineered wood, herringbone, staircase flooring and subfloor levelling by Sherwood Floors.",
  path: "/services/",
});

// Secondary photo for each row (different from the card and hero images)
const secondary: Record<string, string> = {
  "laminate-flooring": "L6",
  "lvt-flooring": "LVT3",
  "engineered-wood-flooring": "E1",
  "herringbone-flooring": "LVT5",
  "staircase-flooring": "S6",
  "subfloor-preparation": "SL1",
};

const process = [
  { title: "Get in touch", text: "WhatsApp, call or email us. Photos of the space are welcome." },
  { title: "Your quote", text: "We look at the space and give you a clear, free quote." },
  { title: "Preparation", text: "We prepare and level the subfloor where needed." },
  { title: "Installation", text: "Your floor is fitted with care, down to the last threshold." },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Flooring services"
        title={<>Our flooring <em>services</em>.</>}
        lead="Six specialist services. One standard of workmanship."
        image="E6"
        imagePosition="50% 70%"
        crumbs={[{ label: "Services" }]}
      >
        <div className="btn-row">
          <Button href={whatsappUrl()} variant="whatsapp" icon={<WhatsApp size={18} />}>WhatsApp Us</Button>
          <Button href="/contact/" variant="outline-light">Contact Details</Button>
        </div>
      </PageHero>

      <section className="section section--paper">
        <div className="container service-rows">
          {services.map((s) => (
            <article key={s.slug} className="service-row" id={s.slug}>
              <div className="service-row__media" data-reveal>
                <div className="frame"><Photo id={s.cardImage} sizes="(min-width: 960px) 34vw, 100vw" position="50% 65%" /></div>
                <div className="frame"><Photo id={secondary[s.slug]} sizes="(min-width: 960px) 20vw, 40vw" position="50% 60%" /></div>
              </div>
              <div data-reveal data-reveal-delay={1}>
                <span className="service-row__num" aria-hidden>{s.number}</span>
                <h2 className="display-2">{s.name}</h2>
                <p>{s.cardText}</p>
                <ul className="tag-list" aria-label={`${s.name} options`}>
                  {s.options.slice(0, 5).map((o) => <li key={o.title}>{o.title}</li>)}
                </ul>
                <Button href={`/services/${s.slug}/`} arrow>Explore {s.short}</Button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <SectionHeading eyebrow="How we work" title={<>Simple, clear and <em>carefully</em> done.</>} />
          <div className="steps" style={{ ["--steps" as string]: 4 }}>
            {process.map((p, i) => (
              <div className="step" key={p.title} data-reveal data-reveal-delay={i}>
                <span className="step__num">0{i + 1}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand image="E2" />
    </>
  );
}
