"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import {
  type GallerySectionId,
  getContextAtGlobalIndex,
  getGlobalIndex,
  getGlobalPlatesFlat,
  getMaxGlobalIndex,
} from "@/lib/site";

type LightboxState = {
  openFromSection: (sectionId: GallerySectionId, localIndex: number) => void;
};

const LightboxContext = createContext<LightboxState | null>(null);

export function useLightbox() {
  const ctx = useContext(LightboxContext);
  if (!ctx) throw new Error("useLightbox must be used within LightboxProvider");
  return ctx;
}

function Arrow({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-6 w-6"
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

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [globalIndex, setGlobalIndex] = useState<number | null>(null);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const dragRef = useRef<{
    x: number;
    y: number;
    id: number;
    active: boolean;
  } | null>(null);

  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);

  const openFromSection = useCallback(
    (sectionId: GallerySectionId, localIndex: number) => {
      prevFocusRef.current = document.activeElement as HTMLElement | null;
      setGlobalIndex(getGlobalIndex(sectionId, localIndex));
    },
    []
  );

  const close = useCallback(() => {
    if (globalIndex === null) return;
    const max = getMaxGlobalIndex();
    const destId =
      globalIndex === max ? "record" : getContextAtGlobalIndex(globalIndex)?.elementId;
    setGlobalIndex(null);
    setDragX(0);
    setDragging(false);
    dragRef.current = null;
    prevFocusRef.current?.focus();
    if (destId) {
      requestAnimationFrame(() => {
        const el = document.getElementById(destId);
        if (el) {
          const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
        }
      });
    }
  }, [globalIndex]);

  const go = useCallback((dir: 1 | -1) => {
    setGlobalIndex((i) => {
      if (i === null) return i;
      const max = getMaxGlobalIndex();
      if (dir === 1) return i < max ? i + 1 : i;
      return i > 0 ? i - 1 : i;
    });
  }, []);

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
    setDragging(false);
    setDragX(0);
    const threshold = 48;
    if (dx <= -threshold) go(1);
    else if (dx >= threshold) go(-1);
  };

  useEffect(() => {
    if (globalIndex === null) return;
    closeButtonRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [globalIndex, close, go]);

  const plates = getGlobalPlatesFlat();
  const maxIndex = getMaxGlobalIndex();
  const current = globalIndex !== null ? plates[globalIndex] : undefined;

  return (
    <LightboxContext.Provider value={{ openFromSection }}>
      {children}
      {globalIndex !== null && current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${current.label}, image ${globalIndex + 1} of ${maxIndex + 1}`}
          className="fixed inset-0 z-50 flex flex-col bg-ink/[0.94]"
          onClick={close}
        >
          <div className="flex items-center justify-between px-4 py-3 sm:px-6">
            <p className="archival text-sand/70">
              {current.label}
              <span className="ml-3 text-sand/40">
                {globalIndex + 1} / {maxIndex + 1}
              </span>
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  go(-1);
                }}
                aria-label="Previous image"
                disabled={globalIndex <= 0}
                className="grid h-11 w-11 place-items-center rounded-full border border-sand/25 text-sand transition hover:border-sand/60 hover:bg-sand/10 disabled:opacity-30"
              >
                <Arrow dir="prev" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  go(1);
                }}
                aria-label="Next image"
                disabled={globalIndex >= maxIndex}
                className="grid h-11 w-11 place-items-center rounded-full border border-sand/25 text-sand transition hover:border-sand/60 hover:bg-sand/10 disabled:opacity-30"
              >
                <Arrow dir="next" />
              </button>
              <button
                type="button"
                ref={closeButtonRef}
                onClick={close}
                aria-label="Close"
                className="ml-1 grid h-11 w-11 place-items-center rounded-full border border-sand/25 text-sand transition hover:border-sand/60 hover:bg-sand/10"
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                >
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            </div>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-8 sm:px-12">
            <figure
              className="relative max-h-full w-full touch-pan-y-pinch"
              onClick={(e) => e.stopPropagation()}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={finishDrag}
              onPointerCancel={finishDrag}
              style={{
                transform: dragX ? `translateX(${dragX}px)` : undefined,
                transition: dragging
                  ? "none"
                  : "transform 220ms cubic-bezier(0.25, 1, 0.5, 1)",
              }}
            >
              <ResponsiveImage
                src={current.src}
                alt={current.alt}
                sizes="100vw"
                draggable={false}
                className="mx-auto max-h-[76vh] w-auto max-w-full object-contain shadow-[0_30px_90px_oklch(0.1_0.02_40_/0.5)]"
              />
              <figcaption className="mt-4 flex flex-wrap items-baseline justify-center gap-x-6 gap-y-1 text-center">
                <span className="text-sand/85">{current.caption}</span>
                <span className="archival text-sand/45">{current.label}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      )}
    </LightboxContext.Provider>
  );
}
