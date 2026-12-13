import { site, whatsappUrl } from "@/data/site";
import { Phone, WhatsApp } from "./Icons";

/**
 * Always-available contact shortcuts:
 * - floating circular WhatsApp button (all screen sizes)
 * - fixed bottom call bar on mobile/tablet (≤960px), with the WhatsApp button sitting above it
 */
export default function ContactDock() {
  return (
    <>
      <a
        className="whatsapp-fab"
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Sherwood Floors on WhatsApp (opens WhatsApp)"
      >
        <WhatsApp size={30} />
        <span className="whatsapp-fab__label" aria-hidden>WhatsApp us</span>
      </a>
      <a className="call-bar" href={site.phone.href} aria-label={`Call Sherwood Floors on ${site.phone.display}`}>
        <Phone size={19} />
        <span className="call-bar__text">Call <strong>{site.phone.display}</strong></span>
      </a>
    </>
  );
}
