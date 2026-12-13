"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site, whatsappUrl } from "@/data/site";
import { services } from "@/data/services";
import { ArrowRight, Chevron, Close, Instagram, Mail, Phone, WhatsApp } from "./Icons";
import Logo from "./Logo";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false); // mobile drawer
  const [servicesOpen, setServicesOpen] = useState(false); // desktop dropdown
  const [mobileServices, setMobileServices] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const hoverOpenedAt = useRef(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation
  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  // Lock scroll while the mobile drawer is open; Escape closes everything
  useEffect(() => {
    document.documentElement.classList.toggle("no-scroll", menuOpen);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setServicesOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  // Close desktop dropdown when clicking elsewhere / focus leaves
  useEffect(() => {
    if (!servicesOpen) return;
    const onDown = (e: MouseEvent) => {
      if (!dropdownRef.current?.contains(e.target as Node)) setServicesOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [servicesOpen]);

  const openSoon = () => {
    window.clearTimeout(closeTimer.current);
    if (!servicesOpen) hoverOpenedAt.current = Date.now();
    setServicesOpen(true);
  };
  const closeSoon = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setServicesOpen(false), 160);
  };

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname?.startsWith(href));

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <header className={["site-header", scrolled && "is-scrolled", menuOpen && "is-menu-open"].filter(Boolean).join(" ")}>
        <div className="site-header__inner container">
          <Link href="/" className="site-header__logo" aria-label="Sherwood Floors, home">
            <Logo />
          </Link>

          <nav className="desktop-nav" aria-label="Main">
            <ul>
              {nav.map((item) =>
                "hasMenu" in item ? (
                  <li
                    key={item.href}
                    ref={dropdownRef}
                    className={["has-dropdown", servicesOpen && "is-open"].filter(Boolean).join(" ")}
                    onMouseEnter={openSoon}
                    onMouseLeave={closeSoon}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget as Node)) setServicesOpen(false);
                    }}
                  >
                    <Link href={item.href} className={["nav-link", isActive(item.href) && "is-active"].filter(Boolean).join(" ")}>
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      className="dropdown-toggle"
                      aria-expanded={servicesOpen}
                      aria-controls="services-menu"
                      aria-label="Show flooring services"
                      onClick={() => {
                        // A click straight after hover-open should keep the menu open, not toggle it shut
                        if (Date.now() - hoverOpenedAt.current < 600) return setServicesOpen(true);
                        setServicesOpen((o) => !o);
                      }}
                    >
                      <Chevron size={14} />
                    </button>
                    <div id="services-menu" className="dropdown" hidden={!servicesOpen}>
                      <div className="dropdown__grid">
                        {services.map((s) => (
                          <Link key={s.slug} href={`/services/${s.slug}/`} className="dropdown__item">
                            <span className="dropdown__num">{s.number}</span>
                            <span>
                              <span className="dropdown__title">{s.name}</span>
                              <span className="dropdown__text">{s.cardText}</span>
                            </span>
                          </Link>
                        ))}
                      </div>
                      <Link href="/services/" className="dropdown__all">
                        View all flooring services <ArrowRight size={15} />
                      </Link>
                    </div>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link href={item.href} className={["nav-link", isActive(item.href) && "is-active"].filter(Boolean).join(" ")}>
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="site-header__actions">
            <a href={site.phone.href} className="header-phone" aria-label={`Call ${site.phone.display}`}>
              <Phone size={16} />
              <span>{site.phone.display}</span>
            </a>
            <Link href="/contact/" className="btn btn--primary btn--sm header-cta">
              <span>Request a Quote</span>
            </Link>
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span className="menu-toggle__bars" aria-hidden />
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-menu" className={["mobile-menu", menuOpen && "is-open"].filter(Boolean).join(" ")} aria-hidden={!menuOpen} inert={!menuOpen}>
        <div className="mobile-menu__top">
          <Link href="/" className="mobile-menu__logo" aria-label="Sherwood Floors, home">
            <Logo tone="cream" />
          </Link>
          <button type="button" className="mobile-menu__close" onClick={() => setMenuOpen(false)} aria-label="Close menu">
            <Close size={26} />
          </button>
        </div>
        <nav className="mobile-menu__nav" aria-label="Mobile">
          <ul>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li className={mobileServices ? "is-open" : undefined}>
              <div className="mobile-menu__row">
                <Link href="/services/">Services</Link>
                <button
                  type="button"
                  aria-expanded={mobileServices}
                  aria-controls="mobile-services"
                  aria-label="Toggle services list"
                  onClick={() => setMobileServices((o) => !o)}
                >
                  <Chevron size={22} />
                </button>
              </div>
              {/* One grid track wraps the whole list, so collapsing it to 0fr hides every item together */}
              <div id="mobile-services" className="mobile-menu__sub">
                <ul>
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link href={`/services/${s.slug}/`}>
                        <span className="mobile-menu__num" aria-hidden>{s.number}</span>
                        <span>{s.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
            {nav.filter((n) => !("hasMenu" in n)).map((n) => (
              <li key={n.href}>
                <Link href={n.href}>{n.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/service-areas/">Service Areas</Link>
            </li>
          </ul>
        </nav>
        <div className="mobile-menu__footer">
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp btn--block">
            <WhatsApp size={20} />
            <span>WhatsApp Us</span>
          </a>
          <div className="mobile-menu__contacts">
            <a href={site.phone.href}><Phone size={18} /> {site.phone.display}</a>
            <a href={`mailto:${site.email}`}><Mail size={18} /> Email us</a>
            <a href={site.instagram.url} target="_blank" rel="noopener noreferrer"><Instagram size={18} /> Instagram</a>
          </div>
        </div>
      </div>
    </>
  );
}
