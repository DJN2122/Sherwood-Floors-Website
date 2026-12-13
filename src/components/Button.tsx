import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "./Icons";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "accent" | "whatsapp" | "outline" | "light" | "ghost" | "outline-light";
  arrow?: boolean;
  icon?: ReactNode;
  external?: boolean;
  className?: string;
};

export default function Button({ href, children, variant = "primary", arrow, icon, external, className }: Props) {
  const cls = ["btn", `btn--${variant}`, className].filter(Boolean).join(" ");
  const inner = (
    <>
      {icon}
      <span>{children}</span>
      {arrow && <ArrowRight className="btn__arrow" size={16} />}
    </>
  );
  // tel:, mailto: and external links use a plain anchor
  if (external || /^(tel:|mailto:|https?:)/.test(href)) {
    const ext = /^https?:/.test(href);
    return (
      <a href={href} className={cls} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {inner}
      </a>
    );
  }
  return <Link href={href} className={cls}>{inner}</Link>;
}
