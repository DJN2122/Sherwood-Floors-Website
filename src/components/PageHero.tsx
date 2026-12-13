import type { ReactNode } from "react";
import Link from "next/link";
import Photo from "./Photo";

type Crumb = { label: string; href?: string };

type Props = {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  image: string;
  imagePosition?: string;
  crumbs?: Crumb[];
  children?: ReactNode;
};

/** Split hero for inner pages: deep green text panel beside a full-bleed photograph. */
export default function PageHero({ eyebrow, title, lead, image, imagePosition = "50% 60%", crumbs, children }: Props) {
  return (
    <section className="page-hero">
      <div className="page-hero__text">
        <div className="page-hero__inner">
          {crumbs && (
            <nav aria-label="Breadcrumb" className="breadcrumbs">
              <ol>
                <li><Link href="/">Home</Link></li>
                {crumbs.map((c) => (
                  <li key={c.label}>{c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>
                ))}
              </ol>
            </nav>
          )}
          <p className="eyebrow eyebrow--light">{eyebrow}</p>
          <h1 className="display-1">{title}</h1>
          {lead && <p className="page-hero__lead">{lead}</p>}
          {children}
        </div>
      </div>
      <div className="page-hero__media">
        <Photo id={image} priority sizes="(min-width: 960px) 55vw, 100vw" position={imagePosition} />
      </div>
    </section>
  );
}
