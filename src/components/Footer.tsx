import Link from "next/link";
import { site, whatsappUrl } from "@/data/site";
import { services } from "@/data/services";
import { FullLogo } from "./Logo";
import { Instagram, Mail, Phone, WhatsApp } from "./Icons";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <FullLogo tone="cream" className="site-footer__logo" />
          <p>
            Domestic and commercial flooring installation across Dublin, Meath, Kildare, Wicklow and up towards Drogheda.
            {` ${site.yearsExperience}`} years of experience. Fully insured.
          </p>
        </div>

        <nav className="site-footer__col" aria-label="Flooring services">
          <h2 className="site-footer__title">Flooring</h2>
          <ul>
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}/`}>{s.name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="site-footer__col" aria-label="Company">
          <h2 className="site-footer__title">Company</h2>
          <ul>
            <li><Link href="/about/">About Us</Link></li>
            <li><Link href="/projects/">Our Projects</Link></li>
            <li><Link href="/service-areas/">Service Areas</Link></li>
            <li><Link href="/services/">All Services</Link></li>
            <li><Link href="/contact/">Contact Us</Link></li>
          </ul>
        </nav>

        <div className="site-footer__col">
          <h2 className="site-footer__title">Get in touch</h2>
          <ul className="site-footer__contact">
            <li><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer"><WhatsApp size={17} /> WhatsApp us</a></li>
            <li><a href={site.phone.href}><Phone size={17} /> {site.phone.display}</a></li>
            <li><a href={`mailto:${site.email}`}><Mail size={17} /> {site.email}</a></li>
            <li>
              <a href={site.instagram.url} target="_blank" rel="noopener noreferrer">
                <Instagram size={17} /> {site.instagram.handle}
              </a>
            </li>
          </ul>
          <Link href="/contact/" className="btn btn--light btn--sm site-footer__cta"><span>Get a Free Quote</span></Link>
        </div>
      </div>
      <div className="container site-footer__bottom">
        <p>© {year} Sherwood Floors. All rights reserved.</p>
        <p>Flooring installation in Dublin, Meath, Kildare &amp; Wicklow</p>
      </div>
    </footer>
  );
}
