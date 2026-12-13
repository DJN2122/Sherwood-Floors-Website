"use client";

import { useMemo, useState } from "react";
import { photosFor } from "@/data/images";
import Carousel from "./Carousel";
import Lightbox from "./Lightbox";
import Photo from "./Photo";
import { Expand } from "./Icons";

type Props = {
  ids: string[];
  label: string;
  /** "carousel" for larger sets, "collage" for 3 or 4 photographs */
  layout?: "carousel" | "collage";
};

/** Project photographs as an auto-playing carousel or a compact collage. Any photo opens full screen. */
export default function PhotoGallery({ ids, label, layout = "carousel" }: Props) {
  const items = useMemo(() => photosFor(ids), [ids]);
  const [index, setIndex] = useState<number | null>(null);

  const tile = (i: number, sizes: string) => {
    const p = items[i];
    return (
      <button type="button" className="photo-tile" onClick={() => setIndex(i)} aria-label={`View full screen: ${p.alt}`}>
        <Photo id={p.id} sizes={sizes} position="50% 62%" />
        <span className="photo-tile__zoom" aria-hidden>
          <Expand size={16} />
        </span>
      </button>
    );
  };

  return (
    <>
      {layout === "collage" ? (
        <ul className={`photo-collage photo-collage--${Math.min(items.length, 4)}`} aria-label={label}>
          {items.slice(0, 4).map((p, i) => (
            <li key={p.id}>{tile(i, i === 0 ? "(min-width: 960px) 40vw, 100vw" : "(min-width: 960px) 30vw, 50vw")}</li>
          ))}
        </ul>
      ) : (
        <Carousel label={label} variant="photos">
          {items.map((p, i) => (
            <div key={p.id}>{tile(i, "(min-width: 1180px) 420px, (min-width: 700px) 48vw, 82vw")}</div>
          ))}
        </Carousel>
      )}
      {index !== null && <Lightbox items={items} index={index} onIndex={setIndex} onClose={() => setIndex(null)} />}
    </>
  );
}
