/**
 * Header lock-up: the herringbone emblem (cropped from the original logo file,
 * images/COMPANY LOGO.jpeg) beside the company name, so it stays legible at
 * navigation size. The full original logo is used in the footer and About page.
 */
export default function Logo({ tone = "green" }: { tone?: "green" | "cream" }) {
  return (
    <span className={`logo logo--${tone}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/brand/logo-emblem-${tone}.png`} alt="" width={431} height={453} className="logo__mark" />
      <span className="logo__text">
        <span className="logo__name">Sherwood</span>
        <span className="logo__sub">Floors</span>
      </span>
    </span>
  );
}

export function FullLogo({ tone = "green", className }: { tone?: "green" | "cream"; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`/brand/logo-full-${tone}.png`} alt="Sherwood Floors" className={className} width={831} height={702} loading="lazy" />
  );
}
