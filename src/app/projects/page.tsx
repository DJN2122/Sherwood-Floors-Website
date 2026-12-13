import type { Metadata } from "next";
import Button from "@/components/Button";
import CtaBand from "@/components/CtaBand";
import Gallery from "@/components/Gallery";
import PageHero from "@/components/PageHero";
import { photos } from "@/data/images";
import { site, whatsappUrl } from "@/data/site";
import { WhatsApp } from "@/components/Icons";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Our Projects | Flooring Installations in Dublin | Sherwood Floors",
  description:
    "Browse real flooring installations by Sherwood Floors: herringbone, engineered wood, laminate, LVT, staircases and subfloor levelling in homes across Dublin and surrounding counties.",
  path: "/projects/",
});

// Interleave categories so the default "All" view has variety
const order = ["E7", "LH3", "S7", "LVT5", "E3", "L1", "S2", "E9", "LH2", "LVT1", "E5", "S3", "L5", "E8", "SL3", "LVT2", "E1", "S1", "LH1", "L2", "E4", "LVT4", "S6", "E6", "L4", "SL2", "LH4", "S4", "E2", "LVT3", "L3", "S5", "L6", "SL1"];

export default function ProjectsPage() {
  const ids = [...order, ...photos.map((p) => p.id).filter((id) => !order.includes(id))];
  return (
    <>
      <PageHero
        eyebrow="Our projects"
        title={<>Our work, <em>floor</em> by floor.</>}
        lead="A portfolio of real Sherwood Floors installations — every photograph taken on our own projects in homes and spaces across Dublin and the surrounding counties."
        image="E8"
        imagePosition="50% 60%"
        crumbs={[{ label: "Projects" }]}
      >
        <div className="btn-row">
          <Button href={whatsappUrl()} variant="whatsapp" icon={<WhatsApp size={18} />}>WhatsApp Us</Button>
          <Button href={site.instagram.url} variant="outline-light">More on Instagram</Button>
        </div>
      </PageHero>

      <section className="section section--paper" aria-label="Project gallery">
        <div className="container">
          <Gallery ids={ids} filters={["herringbone", "engineered", "laminate", "lvt", "stairs", "subfloor"]} label="Sherwood Floors projects" />
        </div>
      </section>

      <CtaBand title="Like what you see?" image="E9" />
    </>
  );
}
