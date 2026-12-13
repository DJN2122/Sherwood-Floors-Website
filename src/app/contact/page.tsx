import type { Metadata } from "next";
import Link from "next/link";
import Photo from "@/components/Photo";
import { ArrowRight, Instagram, Mail, Phone, Pin, WhatsApp } from "@/components/Icons";
import { site, whatsappUrl } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Contact Sherwood Floors | WhatsApp, Call or Email for a Free Quote",
  description:
    "Contact Sherwood Floors for a free flooring quote. WhatsApp or call 087 233 8638, email us, or follow our work on Instagram. Serving Dublin, Meath, Kildare and Wicklow.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <>
      <section className="contact-hero">
        <div className="contact-hero__text">
          <div className="contact-hero__inner">
            <nav aria-label="Breadcrumb" className="breadcrumbs breadcrumbs--dark">
              <ol>
                <li><Link href="/">Home</Link></li>
                <li><span aria-current="page">Contact</span></li>
              </ol>
            </nav>
            <p className="eyebrow">Contact Sherwood Floors</p>
            <h1 className="display-1">Let’s talk about your <em>floor</em>.</h1>
            <p className="lead contact-hero__lead">
              The quickest way to reach us is on WhatsApp — send a few details and photos of the space, and we’ll get back to
              you about a free, no-obligation quote.
            </p>

            <div className="contact-actions">
              <a className="contact-action contact-action--whatsapp" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                <span className="contact-action__icon"><WhatsApp size={30} /></span>
                <span className="contact-action__body">
                  <span className="contact-action__title">WhatsApp Us</span>
                  <span className="contact-action__sub">Opens a WhatsApp chat with us</span>
                </span>
                <ArrowRight size={20} className="contact-action__arrow" />
              </a>
              <a className="contact-action" href={site.phone.href}>
                <span className="contact-action__icon"><Phone size={22} /></span>
                <span className="contact-action__body">
                  <span className="contact-action__title">Call Us</span>
                  <span className="contact-action__sub">{site.phone.display}</span>
                </span>
              </a>
              <a className="contact-action" href={`mailto:${site.email}?subject=${encodeURIComponent("Flooring quote enquiry")}`}>
                <span className="contact-action__icon"><Mail size={22} /></span>
                <span className="contact-action__body">
                  <span className="contact-action__title">Email Us</span>
                  <span className="contact-action__sub">{site.email}</span>
                </span>
              </a>
              <a className="contact-action contact-action--wide" href={site.instagram.url} target="_blank" rel="noopener noreferrer">
                <span className="contact-action__icon"><Instagram size={22} /></span>
                <span className="contact-action__body">
                  <span className="contact-action__title">Follow Us on Instagram</span>
                  <span className="contact-action__sub">{site.instagram.handle}</span>
                </span>
              </a>
            </div>
          </div>
        </div>
        <div className="contact-hero__media" aria-hidden>
          <Photo id="E7" priority sizes="(min-width: 960px) 45vw, 100vw" position="50% 65%" alt="" />
        </div>
      </section>

      <section className="section section--tight section--paper" aria-labelledby="details-title">
        <div className="container">
          <h2 id="details-title" className="sr-only">Contact details</h2>
          <dl className="contact-details">
            <div>
              <dt>Business</dt>
              <dd className="contact-details__name">Sherwood Floors</dd>
            </div>
            <div>
              <dt><Phone size={15} /> Telephone</dt>
              <dd><a href={site.phone.href}>{site.phone.display}</a></dd>
            </div>
            <div>
              <dt><Mail size={15} /> Email</dt>
              <dd><a href={`mailto:${site.email}`}>{site.email}</a></dd>
            </div>
            <div>
              <dt><Instagram size={15} /> Instagram</dt>
              <dd><a href={site.instagram.url} target="_blank" rel="noopener noreferrer">{site.instagram.handle}</a></dd>
            </div>
            <div className="contact-details__wide">
              <dt><Pin size={15} /> Service areas</dt>
              <dd>Dublin, Meath, Kildare and Wicklow — extending from Wicklow to Drogheda. Domestic and commercial projects.</dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}
