import type { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/Button";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { Pin, WhatsApp } from "@/components/Icons";
import { services } from "@/data/services";
import { site, whatsappUrl } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Flooring Installers Dublin, Meath, Kildare & Wicklow | Service Areas",
  description:
    "Sherwood Floors installs flooring for domestic and commercial customers throughout Dublin, Meath, Kildare and Wicklow, and north towards Drogheda.",
  path: "/service-areas/",
});

const regions = [
  {
    name: "Dublin",
    heading: "Flooring installation in Dublin",
    text: "Dublin is at the heart of the area we serve. We install laminate, LVT, engineered wood, herringbone and staircase flooring in homes and commercial premises across the city and county — from period houses to new-build apartments.",
  },
  {
    name: "Meath",
    heading: "Flooring installers in Meath",
    text: "We regularly travel into Meath for domestic and commercial flooring projects, including new builds and extensions where proper subfloor preparation and levelling is essential.",
  },
  {
    name: "Kildare",
    heading: "Flooring installers in Kildare",
    text: "Homeowners and businesses in Kildare can call on Sherwood Floors for the full range of our services, from straight plank laminate to bespoke engineered wood designs.",
  },
  {
    name: "Wicklow",
    heading: "Flooring installers in Wicklow",
    text: "Our service area stretches south into Wicklow, where we install everything from durable LVT in busy family homes to statement herringbone hallways and staircases.",
  },
  {
    name: "Towards Drogheda",
    heading: "North Dublin and towards Drogheda",
    text: "To the north, we cover the coastal corridor up towards Drogheda — bringing the same care and workmanship to every project, wherever it is.",
  },
];

export default function ServiceAreasPage() {
  return (
    <>
      <PageHero
        eyebrow="Service areas"
        title={<>From <em>Wicklow</em> to Drogheda.</>}
        lead="Sherwood Floors provides domestic and commercial flooring installation throughout Dublin and the surrounding counties."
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
            title={<>Local flooring specialists for the <em>greater Dublin</em> area.</>}
            intro="Not sure whether we cover your location? Get in touch — if you are within reach of Dublin, there is a very good chance we can help."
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

      <section className="section section--cream">
        <div className="container">
          <SectionHeading eyebrow="Available in every area" title={<>Our flooring <em>services</em></>} />
          <ul className="options">
            {services.map((s) => (
              <li className="option" key={s.slug} data-reveal>
                <span className="option__num">{s.number}</span>
                <h3><Link href={`/services/${s.slug}/`} style={{ textDecoration: "none" }}>{s.name}</Link></h3>
                <p>{s.cardText}</p>
              </li>
            ))}
          </ul>
          <p className="muted spacer-top">
            Call <a href={site.phone.href}>{site.phone.display}</a> or <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">message us on WhatsApp</a> for a free quote.
          </p>
        </div>
      </section>

      <CtaBand image="L4" />
    </>
  );
}
