"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { categoryLabels, photosFor, type Category, type Photo as PhotoT } from "@/data/images";
import Photo, { srcFor } from "./Photo";
import { ArrowLeft, ArrowRight, Close } from "./Icons";

type Props = {
  ids: string[];
  /** Show category filter buttons */
  filters?: Category[];
  /** Visual rhythm: tiles alternate between these aspect ratios */
  columns?: 2 | 3 | 4;
  label?: string;
};

const SHAPES = ["tall", "square", "standard", "standard", "tall", "square"];

export default function Gallery({ ids, filters, columns = 3, label = "Project gallery" }: Props) {
  const all = useMemo(() => photosFor(ids), [ids]);
  const [filter, setFilter] = useState<Category | "all">("all");
  const [index, setIndex] = useState<number | null>(null);

  const visible = useMemo(() => (filter === "all" ? all : all.filter((p) => p.categories.includes(filter))), [all, filter]);

  // Read ?category= from the URL so service pages can deep-link into a filtered view
  useEffect(() => {
    if (!filters) return;
    const c = new URLSearchParams(window.location.search).get("category") as Category | null;
    if (c && filters.includes(c)) setFilter(c);
  }, [filters]);

  const choose = (c: Category | "all") => {
    setFilter(c);
    if (filters) {
      const url = new URL(window.location.href);
      if (c === "all") url.searchParams.delete("category");
      else url.searchParams.set("category", c);
      window.history.replaceState(null, "", url);
    }
  };

  return (
    <div className="gallery">
      {filters && (
        <div className="gallery__filters" role="group" aria-label="Filter projects by flooring type">
          {(["all", ...filters] as const).map((c) => {
            const count = c === "all" ? all.length : all.filter((p) => p.categories.includes(c)).length;
            return (
              <button
                key={c}
                type="button"
                className={["filter-btn", filter === c && "is-active"].filter(Boolean).join(" ")}
                aria-pressed={filter === c}
                onClick={() => choose(c)}
              >
                {c === "all" ? "All projects" : categoryLabels[c]}
                <span className="filter-btn__count">{count}</span>
              </button>
            );
          })}
        </div>
      )}
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} photographs
      </p>
      <ul className={`gallery__grid gallery__grid--${columns}`} aria-label={label} key={filter}>
        {visible.map((p, i) => (
          <li key={p.id} className={`gallery__item gallery__item--${SHAPES[i % SHAPES.length]}`} style={{ animationDelay: `${Math.min(i, 12) * 40}ms` }}>
            <button type="button" className="gallery__btn" onClick={() => setIndex(i)} aria-label={`View larger: ${p.alt}`}>
              <Photo id={p.id} sizes={`(min-width: 1100px) ${Math.round(100 / columns)}vw, (min-width: 640px) 50vw, 100vw`} position="50% 62%" />
              <span className="gallery__caption" aria-hidden>
                <span>{p.categories.map((c) => categoryLabels[c]).join(" · ")}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      {index !== null && <Lightbox items={visible} index={index} onIndex={setIndex} onClose={() => setIndex(null)} />}
    </div>
  );
}

function Lightbox({ items, index, onIndex, onClose }: { items: PhotoT[]; index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);
  const [loaded, setLoaded] = useState(false);
  const p = items[index];

  const go = useCallback((d: number) => onIndex((index + d + items.length) % items.length), [index, items.length, onIndex]);

  useEffect(() => setLoaded(false), [index]);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.documentElement.classList.add("no-scroll");
    return () => {
      document.documentElement.classList.remove("no-scroll");
      previouslyFocused?.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Tab") {
        // keep focus inside the dialog
        const f = dialogRef.current?.querySelectorAll<HTMLElement>("button");
        if (!f || !f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  // Preload neighbours for instant navigation
  useEffect(() => {
    [1, -1].forEach((d) => {
      const n = items[(index + d + items.length) % items.length];
      const img = new Image();
      img.src = srcFor(n, 1200);
    });
  }, [index, items]);

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      ref={dialogRef}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <button ref={closeRef} type="button" className="lightbox__close" onClick={onClose} aria-label="Close photo viewer">
        <Close size={26} />
      </button>
      {items.length > 1 && (
        <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={() => go(-1)} aria-label="Previous photo">
          <ArrowLeft size={24} />
        </button>
      )}
      <figure className="lightbox__figure" onClick={(e) => e.target === e.currentTarget && onClose()}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={p.id}
          src={srcFor(p, 1200)}
          alt={p.alt}
          width={p.width}
          height={p.height}
          className={["lightbox__img", loaded && "is-loaded"].filter(Boolean).join(" ")}
          onLoad={() => setLoaded(true)}
        />
        <figcaption className="lightbox__caption">
          <span>{p.alt}</span>
          <span className="lightbox__count">
            {index + 1} / {items.length}
          </span>
        </figcaption>
      </figure>
      {items.length > 1 && (
        <button type="button" className="lightbox__nav lightbox__nav--next" onClick={() => go(1)} aria-label="Next photo">
          <ArrowRight size={24} />
        </button>
      )}
    </div>
  );
}
