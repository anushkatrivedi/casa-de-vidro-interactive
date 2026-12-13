"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { useLightbox } from "@/components/Lightbox";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { type GallerySectionId, type Plate } from "@/lib/site";

function Arrow({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {dir === "prev" ? (
        <path d="M15 5 8 12l7 7" />
      ) : (
        <path d="m9 5 7 7-7 7" />
      )}
    </svg>
  );
}

type PlateCarouselProps = {
  plates: Plate[];
  ariaLabel: string;
  sectionId: GallerySectionId;
  autoPlayMs?: number;
  frameClassName?: string;
  imageClassName?: string;
  sizes?: string;
  showThumbnails?: boolean;
};

export function PlateCarousel({
  plates,
  ariaLabel,
  sectionId,
  autoPlayMs = 0,
  frameClassName = "h-[clamp(28rem,44vh,20rem)]",
  imageClassName = "object-contain",
  sizes = "(min-width: 1024px) 1200px, 100vw",
  showThumbnails = true,
}: PlateCarouselProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const dragRef = useRef<{
    x: number;
    y: number;
    id: number;
    active: boolean;
  } | null>(null);
  const suppressClickRef = useRef(false);
  const { openFromSection } = useLightbox();

  const count = plates.length;
  const plate = plates[index];

  useEffect(() => {
    if (!autoPlayMs || paused || dragging || count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => {
      setIndex((i) => (i + 1) % count);
    }, autoPlayMs);
    return () => window.clearInterval(t);
  }, [autoPlayMs, paused, dragging, count]);

  const go = (dir: 1 | -1) => setIndex((i) => (i + dir + count) % count);

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    dragRef.current = { x: e.clientX, y: e.clientY, id: e.pointerId, active: false };
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.active) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        suppressClickRef.current = true;
        window.setTimeout(() => {
          suppressClickRef.current = false;
        }, 250);
        dragRef.current = null;
        return;
      }
      d.active = true;
      setDragging(true);
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    }
    setDragX(dx);
  };

  const finishDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    const wasActive = d.active;
    dragRef.current = null;
    if (!wasActive) return;
    suppressClickRef.current = true;
    window.setTimeout(() => {
      suppressClickRef.current = false;
    }, 250);
    setDragging(false);
    setDragX(0);
    const threshold = 48;
    if (dx <= -threshold) go(1);
    else if (dx >= threshold) go(-1);
  };

  return (
    <div
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      aria-roledescription="carousel"
      aria-label={ariaLabel}
    >
      <div
        className="mx-auto mt-2 max-w-[1200px] px-0 sm:px-10"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div className={`relative overflow-hidden bg-clay-soft ${frameClassName}`}>
          <div
            className="h-full w-full touch-pan-y-pinch"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={finishDrag}
            style={{
              transform: dragX ? `translateX(${dragX}px)` : undefined,
              transition: dragging ? "none" : "transform 220ms cubic-bezier(0.25, 1, 0.5, 1)",
            }}
          >
              <button
                type="button"
                onClick={() => {
                  if (suppressClickRef.current) {
                    suppressClickRef.current = false;
                    return;
                  }
                  if (dragging || Math.abs(dragX) > 4) return;
                  openFromSection(sectionId, index);
                }}
                aria-label={`Open ${plate.label}, ${plate.caption ?? ""}, full screen`}
                className="plate-img group relative block h-full w-full cursor-zoom-in"
              >
              <ResponsiveImage
                src={plate.src}
                alt={plate.alt}
                fill
                sizes={sizes}
                className={imageClassName}
                draggable={false}
              />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 border-b border-ink/15 px-5 py-4 sm:px-1">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous view"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink/15 text-ink transition hover:bg-ink/5"
          >
            <Arrow dir="prev" />
          </button>

          <div className="flex min-w-0 flex-1 flex-col items-center gap-1 text-center sm:flex-row sm:items-baseline sm:justify-center sm:gap-4">
            <span className="archival text-ink-soft">{plate.label}</span>
            <span className="text-sm text-ink-soft sm:text-base">
              {plate.caption}
            </span>
            <span className="font-sans text-xs font-semibold tracking-[0.18em] text-ink-soft">
              {index + 1} / {count}
            </span>
          </div>

          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next view"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink/15 text-ink transition hover:bg-ink/5"
          >
            <Arrow dir="next" />
          </button>
        </div>

        {showThumbnails && (
          <div className="mt-5 flex flex-wrap items-center gap-3 px-5 sm:px-1">
            {plates.map((p, i) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show view ${i + 1}: ${p.caption ?? p.label}`}
                aria-current={i === index}
                className={`relative h-14 w-16 shrink-0 overflow-hidden border transition sm:h-16 sm:w-20 ${
                  i === index
                    ? "border-leaf"
                    : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                <ResponsiveImage
                  src={p.src}
                  alt=""
                  fill
                  widths={[160]}
                  sizes="80px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
