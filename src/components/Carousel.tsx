"use client";

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "./Icons";

type Props = {
  children: ReactNode;
  /** Accessible name for the carousel region */
  label: string;
  /** "cards" for category cards, "photos" for project photographs, "reviews" for review cards */
  variant?: "cards" | "photos" | "reviews";
  /** Autoplay delay in milliseconds */
  interval?: number;
  className?: string;
};

/**
 * Lightweight, accessible carousel built on native CSS scroll-snap, so touch swiping is
 * handled by the browser. JavaScript only adds autoplay, arrows and pagination.
 *
 * Autoplay pauses on hover, keyboard focus and touch, stops while the carousel is off-screen
 * or the tab is hidden, and is off by default for visitors who prefer reduced motion.
 */
export default function Carousel({ children, label, variant = "cards", interval = 5000, className }: Props) {
  const slides = Children.toArray(children);
  const regionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const resumeTimer = useRef<number | undefined>(undefined);
  const frame = useRef(0);

  const [active, setActive] = useState(0);
  const [positions, setPositions] = useState(0); // number of distinct scroll stops
  const [playing, setPlaying] = useState(true); // the visitor's play/pause choice
  const [held, setHeld] = useState(false); // temporarily paused by hover, focus or touch
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);

  const stepSize = () => {
    const t = trackRef.current;
    if (!t || t.children.length < 2) return t?.clientWidth || 1;
    return (t.children[1] as HTMLElement).offsetLeft - (t.children[0] as HTMLElement).offsetLeft;
  };

  const measure = useCallback(() => {
    const t = trackRef.current;
    if (!t) return;
    const step = stepSize();
    const maxScroll = t.scrollWidth - t.clientWidth;
    const count = maxScroll <= 2 ? 1 : Math.ceil(maxScroll / step - 0.02) + 1;
    const index = t.scrollLeft >= maxScroll - 2 ? count - 1 : Math.round(t.scrollLeft / step);
    setPositions(count);
    setActive(Math.max(0, Math.min(count - 1, index)));
  }, []);

  const goTo = useCallback(
    (i: number) => {
      const t = trackRef.current;
      if (!t || positions < 2) return;
      const index = (i + positions) % positions;
      const maxScroll = t.scrollWidth - t.clientWidth;
      const left = index === positions - 1 ? maxScroll : index * stepSize();
      t.scrollTo({ left, behavior: reduced ? "auto" : "smooth" });
    },
    [positions, reduced],
  );

  // Measure on mount, on resize and while scrolling (swipe, arrows or autoplay)
  useEffect(() => {
    const t = trackRef.current;
    if (!t) return;
    measure();
    const onScroll = () => {
      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(measure);
    };
    t.addEventListener("scroll", onScroll, { passive: true });
    const ro = new ResizeObserver(measure);
    ro.observe(t);
    return () => {
      t.removeEventListener("scroll", onScroll);
      ro.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, [measure]);

  // Respect reduced-motion preferences: no autoplay, no smooth scrolling
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      setReduced(mq.matches);
      if (mq.matches) setPlaying(false);
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  // Only run autoplay while the carousel is on screen
  useEffect(() => {
    const el = regionRef.current;
    if (!el || !("IntersectionObserver" in window)) return setInView(true);
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Autoplay. Re-created whenever the slide changes, so manual navigation restarts the timer.
  useEffect(() => {
    if (!playing || held || !inView || positions < 2) return;
    const id = window.setTimeout(() => {
      if (!document.hidden) goTo(active + 1);
    }, interval);
    return () => window.clearTimeout(id);
  }, [playing, held, inView, positions, active, interval, goTo]);

  useEffect(() => () => window.clearTimeout(resumeTimer.current), []);

  const hold = () => {
    window.clearTimeout(resumeTimer.current);
    setHeld(true);
  };
  const release = (delay = 0) => {
    window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => setHeld(false), delay);
  };

  const showControls = positions > 1;

  return (
    <div
      ref={regionRef}
      className={["carousel", `carousel--${variant}`, className].filter(Boolean).join(" ")}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onPointerEnter={(e) => e.pointerType === "mouse" && hold()}
      onPointerLeave={(e) => e.pointerType === "mouse" && release()}
      onTouchStart={hold}
      onTouchEnd={() => release(6000)}
      onFocus={(e) => {
        // Pause for keyboard users only; a mouse click on "play" should not pause it again
        if ((e.target as HTMLElement).matches(":focus-visible")) hold();
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) release();
      }}
    >
      <ul ref={trackRef} className="carousel__track">
        {slides.map((slide, i) => (
          <li key={i} className="carousel__slide" role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${slides.length}`}>
            {slide}
          </li>
        ))}
      </ul>

      <div className="carousel__controls" hidden={positions === 1}>
        <div className="carousel__dots" role="group" aria-label="Choose slide">
          {showControls &&
            Array.from({ length: positions }, (_, i) => (
              <button
                key={i}
                type="button"
                className="carousel__dot"
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === active ? "true" : undefined}
                onClick={() => goTo(i)}
              />
            ))}
        </div>
        <div className="carousel__buttons">
          <button
            type="button"
            className="carousel__btn carousel__btn--play"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause automatic slideshow" : "Play automatic slideshow"}
            disabled={!showControls}
          >
            {playing ? <Pause size={16} /> : <Play size={15} />}
          </button>
          <button type="button" className="carousel__btn" onClick={() => goTo(active - 1)} aria-label="Previous slide" disabled={!showControls}>
            <ArrowLeft size={20} />
          </button>
          <button type="button" className="carousel__btn" onClick={() => goTo(active + 1)} aria-label="Next slide" disabled={!showControls}>
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
