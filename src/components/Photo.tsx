import type { CSSProperties } from "react";
import type { Photo as PhotoType } from "@/data/images";
import { photo as getPhoto } from "@/data/images";

const WIDTHS = [480, 800, 1200];

type Props = {
  id: string;
  /** `sizes` attribute — describe how wide the image renders so the browser picks the right file. */
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** CSS object-position, e.g. "50% 70%" to favour the floor in portrait shots */
  position?: string;
  alt?: string;
  style?: CSSProperties;
};

export const srcFor = (p: PhotoType, w = 1200) => `/img/${p.src}-${w}.webp`;
export const srcSetFor = (p: PhotoType) => WIDTHS.map((w) => `${srcFor(p, w)} ${w}w`).join(", ");

/** Responsive, lazy-loaded photograph. Fills its parent (use a sized wrapper). */
export default function Photo({ id, sizes = "100vw", priority, className, position, alt, style }: Props) {
  const p = getPhoto(id);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={["photo", className].filter(Boolean).join(" ")}
      src={srcFor(p, 800)}
      srcSet={srcSetFor(p)}
      sizes={sizes}
      width={p.width}
      height={p.height}
      alt={alt ?? p.alt}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : undefined}
      style={{ objectPosition: position, ...style }}
    />
  );
}
