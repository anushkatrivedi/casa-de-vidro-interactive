"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type TransitionEvent as ReactTransitionEvent,
} from "react";
import { useLightbox } from "@/components/Lightbox";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { type GallerySectionId, type Plate } from "@/lib/site";

const DRAG_THRESHOLD = 48;
const SNAP_DURATION = 240;
const NAV_DURATION = 420;
const NAV_EASE = "var(--ease-out-quint)";
const SNAP_EASE = "var(--ease-out-quart)";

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

function ExpandHint() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-ink/45 px-2.5 py-1.5 text-sand/90 backdrop-blur-sm transition-opacity duration-300 group-hover:bg-ink/60 sm:bottom-4 sm:right-4"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-3.5 w-3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
      </svg>
      <span className="archival hidden text-[0.55rem] tracking-[0.16em] text-sand/90 sm:inline">
        Expand
      </span>
    </span>
  );
}

export function PlateCarousel({
  plates,
  ariaLabel,
  sectionId,
  autoPlayMs = 0,
  frameClassName = "h-[clamp(20rem,72vw,28rem)] sm:h-[clamp(22rem,36vh,30rem)]",
  imageClassName = "object-contain",
  sizes = "(min-width: 1024px) 860px, 100vw",
  showThumbnails = true,
}: PlateCarouselProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [slide, setSlide] = useState<"idle" | "prev" | "next">("idle");
  const [settling, setSettling] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [preloadAdjacent, setPreloadAdjacent] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    x: number;
    y: number;
    id: number;
    active: boolean;
    lastDx: number;
  } | null>(null);
  const suppressClickRef = useRef(false);
  const { openFromSection } = useLightbox();

  const count = plates.length;
  const plate = plates[index];
  const previousPlate = count > 1 ? plates[(index - 1 + count) % count] : plate;
  const nextPlate = count > 1 ? plates[(index + 1) % count] : plate;
  const slides = [previousPlate, plate, nextPlate];
  const isPortrait = plate.height > plate.width;
  const frameStyle = !isPortrait
    ? { aspectRatio: `${plate.width} / ${plate.height}` }
    : undefined;

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setPreloadAdjacent(true);
        io.disconnect();
      },
      { rootMargin: "600px 0px" }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!autoPlayMs || paused || dragging || settling || count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => {
      setIndex((i) => (i + 1) % count);
    }, autoPlayMs);
    return () => window.clearInterval(t);
  }, [autoPlayMs, paused, dragging, settling, count]);

  const jumpTo = (nextIndex: number) => {
    setIndex(nextIndex);
    setSlide("idle");
    setDragging(false);
    setSettling(false);
    setDragX(0);
    setResetting(false);
  };

  const startNavigation = (dir: 1 | -1) => {
    if (count < 2 || settling) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      jumpTo((index + dir + count) % count);
      return;
    }

    setSlide(dir === 1 ? "next" : "prev");
    setSettling(true);
  };

  const go = (dir: 1 | -1) => {
    if (dragging || settling || slide !== "idle") return;
    startNavigation(dir);
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (count < 2 || settling || slide !== "idle") return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    dragRef.current = {
      x: e.clientX,
      y: e.clientY,
      id: e.pointerId,
      active: false,
      lastDx: 0,
    };
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    d.lastDx = dx;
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
    const dx = d.lastDx;
    const wasActive = d.active;
    dragRef.current = null;
    if (!wasActive) return;

    suppressClickRef.current = true;
    window.setTimeout(() => {
      suppressClickRef.current = false;
    }, 250);
    setDragging(false);
    setDragX(0);

    if (dx <= -DRAG_THRESHOLD) startNavigation(1);
    else if (dx >= DRAG_THRESHOLD) startNavigation(-1);
    else setSettling(true);
  };

  const onTrackTransitionEnd = (e: ReactTransitionEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget || e.propertyName !== "transform") return;

    if (slide === "next" || slide === "prev") {
      const dir = slide === "next" ? 1 : -1;
      setIndex((i) => (i + dir + count) % count);
      setSlide("idle");
      setSettling(false);
      setResetting(true);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setResetting(false));
      });
      return;
    }

    setSettling(false);
  };

  const trackTransform =
    slide === "next"
      ? "translate3d(-66.6667%, 0, 0)"
      : slide === "prev"
        ? "translate3d(0%, 0, 0)"
        : `translate3d(calc(-33.3333% + ${dragX}px), 0, 0)`;
  const trackTransition =
    dragging || resetting
      ? "none"
      : `transform ${slide === "idle" ? SNAP_DURATION : NAV_DURATION}ms ${
          slide === "idle" ? SNAP_EASE : NAV_EASE
        }`;

  return (
    <div
      ref={rootRef}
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
        <div
          className={`relative mx-auto overflow-hidden bg-color-sand ${isPortrait ? frameClassName : "w-full sm:max-w-[860px]"}`}
          style={frameStyle}
        >
          <div
            className={isPortrait ? "h-full w-full touch-pan-y-pinch select-none" : "absolute inset-0 touch-pan-y-pinch select-none"}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={finishDrag}
          >
            <div
              className="flex h-full w-[300%] will-change-transform"
              style={{ transform: trackTransform, transition: trackTransition }}
              onTransitionEnd={onTrackTransitionEnd}
            >
              {slides.map((p, i) => {
                const isCurrent = i === 1;

                return (
                  <div
                    key={count > 2 ? p.id : `${p.id}-${i}`}
                    aria-hidden={!isCurrent}
                    className="h-full w-1/3 shrink-0"
                  >
                    {isCurrent ? (
                      <button
                        type="button"
                        onClick={() => {
                          if (suppressClickRef.current) {
                            suppressClickRef.current = false;
                            return;
                          }
                          if (dragging || settling || Math.abs(dragX) > 4) return;
                          openFromSection(sectionId, index);
                        }}
                        aria-label={`Open ${p.label}, ${p.caption ?? ""}, full screen`}
                        className="plate-img group relative block h-full w-full cursor-zoom-in"
                      >
                        <ResponsiveImage
                          src={p.src}
                          alt={p.alt}
                          fill
                          priority={preloadAdjacent}
                          sizes={sizes}
                          className={imageClassName}
                          draggable={false}
                        />
                        <ExpandHint />
                      </button>
                    ) : (
                      <div className="relative h-full w-full">
                        <ResponsiveImage
                          src={p.src}
                          alt=""
                          fill
                          priority={preloadAdjacent}
                          sizes={sizes}
                          className={imageClassName}
                          draggable={false}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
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
          <div className="mt-5 flex items-center gap-3 overflow-x-auto overscroll-x-contain px-5 pb-1 sm:px-1 [scrollbar-width:thin]">
            {plates.map((p, i) => (
              <button
                key={p.id}
                type="button"
                onClick={() => jumpTo(i)}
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
