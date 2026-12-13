import { site, whatsappUrl } from "@/data/site";
import Button from "./Button";
import Photo from "./Photo";
import { Mail, Phone, WhatsApp } from "./Icons";

type Props = {
  title?: string;
  text?: string;
  image?: string;
};

/** Closing call-to-action used at the foot of most pages. */
export default function CtaBand({
  title = "Let’s talk about your floor.",
  text = "Message us on WhatsApp or give us a call to talk through your project and arrange a free, no-obligation quote. We cover Dublin and the surrounding counties, from Wicklow to Drogheda.",
  image = "LVT5",
}: Props) {
  return (
    <section className="cta-band" aria-labelledby="cta-title">
      <div className="cta-band__media" aria-hidden>
        <Photo id={image} sizes="(min-width: 960px) 45vw, 100vw" position="50% 65%" alt="" />
      </div>
      <div className="cta-band__content" data-reveal>
        <p className="eyebrow eyebrow--light">Free quotes</p>
        <h2 id="cta-title" className="display-2">{title}</h2>
        <p className="cta-band__text">{text}</p>
        <div className="btn-row">
          <Button href={whatsappUrl()} variant="whatsapp" icon={<WhatsApp size={18} />}>WhatsApp Us</Button>
          <Button href={site.phone.href} variant="outline-light" icon={<Phone size={16} />}>Call {site.phone.display}</Button>
        </div>
        <a className="cta-band__email" href={`mailto:${site.email}`}>
          <Mail size={16} /> Or email us at {site.email}
        </a>
      </div>
    </section>
  );
}
