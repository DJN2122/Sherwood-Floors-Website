import type { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/Button";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { Pin, WhatsApp } from "@/components/Icons";
import { services } from "@/data/services";
import { whatsappUrl } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Flooring Installers Dublin, Meath, Kildare & Wicklow | Service Areas",
  description:
    "Sherwood Floors installs flooring for domestic and commercial customers throughout Dublin, Meath, Kildare and Wicklow, and north towards Drogheda.",
  path: "/service-areas/",
});

const regions = [
  { name: "Dublin", heading: "Flooring installation in Dublin", text: "The heart of our service area, from period houses to new-build apartments." },
  { name: "Meath", heading: "Flooring installers in Meath", text: "Homes, extensions and new builds, with proper subfloor preparation." },
  { name: "Kildare", heading: "Flooring installers in Kildare", text: "Our full range of services, from laminate to bespoke engineered wood." },
  { name: "Wicklow", heading: "Flooring installers in Wicklow", text: "Durable LVT, statement herringbone hallways and staircases." },
  { name: "Towards Drogheda", heading: "North Dublin and towards Drogheda", text: "The coastal corridor north, with the same care on every project." },
];

export default function ServiceAreasPage() {
  return (
    <>
      <PageHero
        eyebrow="Service areas"
        title={<>From <em>Wicklow</em> to Drogheda.</>}
        lead="Domestic and commercial flooring across Dublin and the surrounding counties."
        image="LVT1"
        imagePosition="50% 70%"
        crumbs={[{ label: "Service Areas" }]}
      >
        <div className="btn-row">
          <Button href={whatsappUrl("Hi Sherwood Floors, do you cover my area? I'm interested in getting a quote for flooring installation.")} variant="whatsapp" icon={<WhatsApp size={18} />}>Ask on WhatsApp</Button>
        </div>
      </PageHero>

      <section className="section section--paper">
        <div className="container">
          <SectionHeading
            eyebrow="Where we work"
            title={<>Local flooring specialists for <em>greater Dublin</em>.</>}
            intro="Not sure if we cover your area? Just ask. If you are within reach of Dublin, we can most likely help."
          />
          <ul className="area-list">
            {regions.map((r, i) => (
              <li key={r.name} data-reveal>
                <span className="area-list__num">0{i + 1}</span>
                <h2 className="area-list__name">{r.heading}</h2>
                <Pin size={20} />
                <p className="area-list__note" style={{ maxWidth: "48rem", fontSize: "1rem", marginTop: ".5rem" }}>{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--compact section--cream" aria-labelledby="available-title">
        <div className="container center">
          <h2 id="available-title" className="other-services__title">Available in <em>every area</em>.</h2>
          <ul className="chip-links">
            {services.map((s) => (
              <li key={s.slug}><Link href={`/services/${s.slug}/`}>{s.name}</Link></li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand image="L4" />
    </>
  );
}
