import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
  tone?: "dark" | "light";
  className?: string;
};

export default function SectionHeading({ eyebrow, title, intro, align = "left", as: H = "h2", tone = "dark", className }: Props) {
  return (
    <div className={["section-heading", `section-heading--${align}`, tone === "light" && "section-heading--light", className].filter(Boolean).join(" ")} data-reveal>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <H className="display-2">{title}</H>
      {intro && <div className="section-heading__intro">{intro}</div>}
    </div>
  );
}
