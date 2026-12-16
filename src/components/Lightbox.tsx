"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  type TransitionEvent as ReactTransitionEvent,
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

const SLIDE_WIDTH_PERCENT = 88;
const PEEK_PERCENT = (100 - SLIDE_WIDTH_PERCENT) / 2;
const TRACK_PREV_OFFSET = PEEK_PERCENT;
const TRACK_CENTER_OFFSET = PEEK_PERCENT - SLIDE_WIDTH_PERCENT;
const TRACK_NEXT_OFFSET = PEEK_PERCENT - SLIDE_WIDTH_PERCENT * 2;
const MIN_ZOOM = 1;
const MAX_ZOOM = 4;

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
      className="h-7 w-7"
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

function getImageContentRect(img: HTMLImageElement) {
  const box = img.getBoundingClientRect();
  if (!img.naturalWidth || !img.naturalHeight || !box.width || !box.height) {
    return { left: box.left, top: box.top, width: box.width, height: box.height };
  }

  const imageRatio = img.naturalWidth / img.naturalHeight;
  const boxRatio = box.width / box.height;
  const width = imageRatio > boxRatio ? box.width : box.height * imageRatio;
  const height = imageRatio > boxRatio ? box.width / imageRatio : box.height;
  const left = box.left + (box.width - width) / 2;
  const top = box.top + (box.height - height) / 2;

  return { left, top, width, height };
}

function isPointInsideImage(img: HTMLImageElement, x: number, y: number) {
  const content = getImageContentRect(img);
  return (
    x >= content.left &&
    x <= content.left + content.width &&
    y >= content.top &&
    y <= content.top + content.height
  );
}

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [globalIndex, setGlobalIndex] = useState<number | null>(null);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [navDirection, setNavDirection] = useState<1 | -1 | null>(null);
  const [snap, setSnap] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [imageFrame, setImageFrame] = useState<{
    left: number;
    top: number;
    width: number;
    height: number;
  } | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });

  const dragRef = useRef<{
    x: number;
    y: number;
    id: number;
    active: boolean;
    lastX: number;
    lastTime: number;
    vx: number;
  } | null>(null);
  const panDragRef = useRef<{
    id: number;
    x: number;
    y: number;
    panX: number;
    panY: number;
  } | null>(null);
  const zoomRef = useRef(1);
  const panRef = useRef({ x: 0, y: 0 });
  const navTargetRef = useRef<number | null>(null);
  const frameRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);
  const suppressClickRef = useRef(false);
  const scrollLockRef = useRef<{ y: number; body: string; html: string } | null>(null);
  const closeDestRef = useRef<string | null>(null);
  const globalIndexRef = useRef<number | null>(null);
  const navDirectionRef = useRef<1 | -1 | null>(null);
  const snapRef = useRef(false);
  const reduceMotionRef = useRef(false);

  useEffect(() => {
    globalIndexRef.current = globalIndex;
  }, [globalIndex]);

  useEffect(() => {
    zoomRef.current = zoom;
  }, [zoom]);

  useEffect(() => {
    panRef.current = pan;
  }, [pan]);

  useEffect(() => {
    navDirectionRef.current = navDirection;
  }, [navDirection]);

  useEffect(() => {
    snapRef.current = snap;
  }, [snap]);

  const plates = getGlobalPlatesFlat();
  const maxIndex = getMaxGlobalIndex();
  const current = globalIndex !== null ? plates[globalIndex] : undefined;
  const prev = globalIndex !== null && globalIndex > 0 ? plates[globalIndex - 1] : null;
  const next =
    globalIndex !== null && globalIndex < maxIndex ? plates[globalIndex + 1] : null;
  const isOpen = globalIndex !== null;
  const activeIndex = globalIndex ?? 0;
  const isZoomed = zoom > 1.01;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReduceMotion(media.matches);
      reduceMotionRef.current = media.matches;
    };
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const measureImageFrame = useCallback(() => {
    const frame = frameRef.current;
    const stage = stageRef.current;
    const img = stage?.firstElementChild?.children[1]?.querySelector("img");
    if (!frame || !stage || !(img instanceof HTMLImageElement)) return;
    if (!img.naturalWidth || !img.naturalHeight) return;

    const content = getImageContentRect(img);
    const frameBox = frame.getBoundingClientRect();
    const next = {
      left: content.left - frameBox.left,
      top: content.top - frameBox.top,
      width: content.width,
      height: content.height,
    };

    setImageFrame((prev) =>
      prev &&
      Math.abs(prev.left - next.left) < 0.5 &&
      Math.abs(prev.top - next.top) < 0.5 &&
      Math.abs(prev.width - next.width) < 0.5 &&
      Math.abs(prev.height - next.height) < 0.5
        ? prev
        : next
    );
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const frame = frameRef.current;
    const stage = stageRef.current;
    if (!frame || !stage) return;

    const img = stage.firstElementChild?.children[1]?.querySelector("img");
    const onLoad = () => measureImageFrame();
    const observer = new ResizeObserver(measureImageFrame);
    observer.observe(frame);
    observer.observe(stage);
    if (img instanceof HTMLImageElement) img.addEventListener("load", onLoad);
    window.addEventListener("resize", onLoad);
    measureImageFrame();

    return () => {
      observer.disconnect();
      if (img instanceof HTMLImageElement) img.removeEventListener("load", onLoad);
      window.removeEventListener("resize", onLoad);
    };
  }, [globalIndex, isOpen, measureImageFrame]);

  const clampPan = useCallback((x: number, y: number, scale: number) => {
    if (!imageFrame || scale <= 1) return { x: 0, y: 0 };
    const maxX = (imageFrame.width * (scale - 1)) / 2;
    const maxY = (imageFrame.height * (scale - 1)) / 2;
    return {
      x: Math.min(maxX, Math.max(-maxX, x)),
      y: Math.min(maxY, Math.max(-maxY, y)),
    };
  }, [imageFrame]);

  const resetZoom = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    panDragRef.current = null;
  }, []);

  const applyZoom = useCallback((nextZoom: number, point?: { x: number; y: number }) => {
    const scale = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, nextZoom));
    const frame = frameRef.current;
    const prevScale = zoomRef.current;
    const prevPan = panRef.current;
    let nextPan = scale <= 1.01 ? { x: 0, y: 0 } : prevPan;

    if (frame && point && imageFrame && scale > 1.01 && prevScale > 0) {
      const rect = frame.getBoundingClientRect();
      const localX = point.x - (rect.left + imageFrame.left + imageFrame.width / 2);
      const localY = point.y - (rect.top + imageFrame.top + imageFrame.height / 2);
      nextPan = {
        x: localX - ((localX - prevPan.x) * scale) / prevScale,
        y: localY - ((localY - prevPan.y) * scale) / prevScale,
      };
    }

    setZoom(scale);
    setPan(clampPan(nextPan.x, nextPan.y, scale));
  }, [clampPan, imageFrame]);

  const openFromSection = useCallback(
    (sectionId: GallerySectionId, localIndex: number) => {
      prevFocusRef.current = document.activeElement as HTMLElement | null;
      suppressClickRef.current = false;
      setImageFrame(null);
      setDragX(0);
      setDragging(false);
      setNavDirection(null);
      setSnap(false);
      navTargetRef.current = null;
      resetZoom();
      setGlobalIndex(getGlobalIndex(sectionId, localIndex));
    },
    [resetZoom]
  );

  const close = useCallback(() => {
    const idx = globalIndexRef.current;
    if (idx === null) return;
    const max = getMaxGlobalIndex();
    closeDestRef.current = idx === max ? "record" : (getContextAtGlobalIndex(idx)?.elementId ?? null);
    suppressClickRef.current = false;
    setImageFrame(null);
    setGlobalIndex(null);
    setDragX(0);
    setDragging(false);
    setNavDirection(null);
    setSnap(false);
    navTargetRef.current = null;
    resetZoom();
    prevFocusRef.current?.focus({ preventScroll: true });
  }, [resetZoom]);

  const navigate = useCallback((dir: 1 | -1) => {
    const idx = globalIndexRef.current;
    if (idx === null || navDirectionRef.current !== null || snapRef.current) return;
    const target = idx + dir;
    if (target < 0 || target > getMaxGlobalIndex()) return;

    setDragging(false);
    setDragX(0);
    resetZoom();

    if (reduceMotionRef.current) {
      setGlobalIndex(target);
      return;
    }

    navTargetRef.current = target;
    setNavDirection(dir);
  }, [resetZoom]);

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (navDirection !== null || snap) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const target = e.target as HTMLElement | null;
    if (target?.closest("button")) return;

    if (zoomRef.current > 1.01) {
      panDragRef.current = {
        id: e.pointerId,
        x: e.clientX,
        y: e.clientY,
        panX: panRef.current.x,
        panY: panRef.current.y,
      };
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      return;
    }

    dragRef.current = {
      x: e.clientX,
      y: e.clientY,
      id: e.pointerId,
      active: false,
      lastX: e.clientX,
      lastTime: performance.now(),
      vx: 0,
    };
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const p = panDragRef.current;
    if (p && p.id === e.pointerId) {
      const dx = e.clientX - p.x;
      const dy = e.clientY - p.y;
      if (Math.abs(dx) > 2 || Math.abs(dy) > 2) suppressClickRef.current = true;
      setPan(clampPan(p.panX + dx, p.panY + dy, zoomRef.current));
      return;
    }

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

    const now = performance.now();
    const dt = now - d.lastTime;
    if (dt > 0) d.vx = (e.clientX - d.lastX) / dt;
    d.lastX = e.clientX;
    d.lastTime = now;

    const atStart = globalIndex !== null && globalIndex <= 0;
    const atEnd = globalIndex !== null && globalIndex >= maxIndex;
    const resisted =
      (dx < 0 && atEnd) || (dx > 0 && atStart) ? dx * 0.2 : dx;
    setDragX(resisted);
  };

  const finishDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    const p = panDragRef.current;
    if (p && p.id === e.pointerId) {
      panDragRef.current = null;
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 200);
      return;
    }

    const d = dragRef.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    const wasActive = d.active;
    const vx = d.vx;
    dragRef.current = null;
    if (!wasActive) return;

    suppressClickRef.current = true;
    window.setTimeout(() => {
      suppressClickRef.current = false;
    }, 250);

    const width = stageRef.current?.clientWidth ?? 0;
    const threshold = Math.max(48, width * 0.12);
    const swipeNext = dx < 0 && (dx <= -threshold || vx <= -0.45);
    const swipePrev = dx > 0 && (dx >= threshold || vx >= 0.45);

    if (swipeNext && next) {
      navigate(1);
    } else if (swipePrev && prev) {
      navigate(-1);
    } else {
      setDragging(false);
      setDragX(0);
    }
  };

  const cancelDrag = () => {
    panDragRef.current = null;
    dragRef.current = null;
    setDragging(false);
    setDragX(0);
  };

  const onStageClick = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      e.stopPropagation();
      return;
    }

    if (zoomRef.current > 1.01) {
      e.stopPropagation();
      return;
    }

    const target = e.target as HTMLElement | null;
    const img = target?.closest("img");
    if (!(img instanceof HTMLImageElement)) return;

    const slides = stageRef.current?.firstElementChild?.children;
    const prevImg = slides?.[0]?.querySelector("img");
    const currentImg = slides?.[1]?.querySelector("img");
    const nextImg = slides?.[2]?.querySelector("img");
    if (!isPointInsideImage(img, e.clientX, e.clientY)) return;

    e.stopPropagation();
    if (img === prevImg) navigate(-1);
    else if (img === nextImg) navigate(1);
    else if (img === currentImg) return;
  };

  const onStageDoubleClick = (e: ReactMouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null;
    const img = target?.closest("img");
    if (!(img instanceof HTMLImageElement)) return;
    if (!isPointInsideImage(img, e.clientX, e.clientY)) return;
    e.stopPropagation();
    applyZoom(zoomRef.current > 1.01 ? 1 : 2.2, { x: e.clientX, y: e.clientY });
  };

  const onWheelZoom = (e: React.WheelEvent<HTMLDivElement>) => {
    if (!current) return;
    const target = e.target as HTMLElement | null;
    const img = target?.closest("img");
    if (!(img instanceof HTMLImageElement)) return;
    if (!isPointInsideImage(img, e.clientX, e.clientY)) return;
    e.preventDefault();
    e.stopPropagation();
    const delta = -e.deltaY * (e.ctrlKey ? 0.02 : 0.0025);
    applyZoom(zoomRef.current + delta, { x: e.clientX, y: e.clientY });
  };

  const onTrackTransitionEnd = (e: ReactTransitionEvent<HTMLDivElement>) => {
    if (
      e.target !== e.currentTarget ||
      e.propertyName !== "transform" ||
      navDirection === null
    ) {
      return;
    }
    const target = navTargetRef.current;
    if (target === null) return;

    setSnap(true);
    setGlobalIndex(target);
    setNavDirection(null);
    setDragX(0);
    navTargetRef.current = null;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setSnap(false));
    });
  };

  useEffect(() => {
    if (isOpen) closeButtonRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") {
        e.preventDefault();
        navigate(1);
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        navigate(-1);
      }
    };
    document.addEventListener("keydown", onKey);

    const html = document.documentElement;
    const body = document.body;
    const scrollY = window.scrollY;
    scrollLockRef.current = {
      y: scrollY,
      body: body.getAttribute("style") ?? "",
      html: html.getAttribute("style") ?? "",
    };
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";

    return () => {
      document.removeEventListener("keydown", onKey);
      const lock = scrollLockRef.current;
      const destId = closeDestRef.current;
      if (lock) {
        if (lock.body) body.setAttribute("style", lock.body);
        else body.removeAttribute("style");
        if (lock.html) html.setAttribute("style", lock.html);
        else html.removeAttribute("style");
        scrollLockRef.current = null;
      } else {
        html.style.overflow = "";
        body.style.overflow = "";
        body.style.position = "";
        body.style.top = "";
        body.style.left = "";
        body.style.right = "";
        body.style.width = "";
      }

      const destEl = destId ? document.getElementById(destId) : null;
      closeDestRef.current = null;
      if (destEl) {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        destEl.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      } else if (lock) {
        window.scrollTo(0, lock.y);
      }
    };
  }, [isOpen, close, navigate]);

  const trackTransition =
    snap || dragging || reduceMotion
      ? "none"
      : `transform ${navDirection !== null ? 260 : 220}ms var(--ease-out-quart)`;
  const trackTransform =
    navDirection === 1
      ? `translateX(${TRACK_NEXT_OFFSET}%)`
      : navDirection === -1
        ? `translateX(${TRACK_PREV_OFFSET}%)`
        : `translateX(calc(${TRACK_CENTER_OFFSET}% + ${dragX}px))`;

  return (
    <LightboxContext.Provider value={{ openFromSection }}>
      {children}
      {globalIndex !== null && current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${current.label}, image ${activeIndex + 1} of ${maxIndex + 1}`}
          className="fixed inset-0 z-50 flex touch-none flex-col overscroll-none bg-black/90 backdrop-blur-sm [-webkit-tap-highlight-color:transparent]"
          onClick={close}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={cancelDrag}
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-end px-4 py-3 sm:px-6">
            <button
              type="button"
              ref={closeButtonRef}
              onClick={(e) => {
                e.stopPropagation();
                close();
              }}
              aria-label="Close"
              className="pointer-events-auto grid h-11 w-11 place-items-center rounded-full border border-sand/25 text-sand transition hover:border-sand/60 hover:bg-sand/10"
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

          <div className="relative flex min-h-0 flex-1 flex-col px-4 pb-20 pt-16 sm:px-12">
            <figure ref={frameRef} className="relative flex h-full min-h-0 w-full flex-col">
              <div
                ref={stageRef}
                className={`relative min-h-0 w-full flex-1 select-none overflow-hidden ${
                  isZoomed ? "cursor-grab active:cursor-grabbing" : "cursor-grab active:cursor-grabbing"
                }`}
                onClick={onStageClick}
                onDoubleClick={onStageDoubleClick}
                onWheel={onWheelZoom}
              >
                <div
                  className="flex h-full w-full will-change-transform"
                  style={{ transform: trackTransform, transition: trackTransition }}
                  onTransitionEnd={onTrackTransitionEnd}
                >
                  {[prev, current, next].map((plate, i) => (
                    <div
                      key={plate?.id ?? `empty-${i}`}
                      className="h-full shrink-0 px-2 sm:px-4"
                      style={{ width: `${SLIDE_WIDTH_PERCENT}%` }}
                    >
                      {plate ? (
                        <div
                          className={`relative h-full w-full transition-opacity duration-300 ease-out ${
                            i === 1 ? "opacity-100" : "opacity-50"
                          }`}
                          style={
                            i === 1
                              ? {
                                  transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                                  transformOrigin: "center center",
                                  transition: dragging || navDirection !== null ? "none" : "transform 180ms var(--ease-out-quart), opacity 300ms ease-out",
                                }
                              : undefined
                          }
                        >
                          <ResponsiveImage
                            src={plate.src}
                            alt={plate.alt}
                            fill
                            sizes="100vw"
                            draggable={false}
                            className="object-contain"
                          />
                        </div>
                      ) : (
                        <div aria-hidden="true" className="h-full w-full" />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {imageFrame && (
                <div
                  className="pointer-events-none absolute -translate-y-full text-center"
                  style={{
                    left: imageFrame.left,
                    top: imageFrame.top - 8,
                    width: imageFrame.width,
                  }}
                >
                  <p className="archival text-sand/50">
                    {activeIndex + 1} / {maxIndex + 1}
                  </p>
                  <p className="archival mt-1 text-sand/45">{current.label}</p>
                </div>
              )}

              {imageFrame && (
                <figcaption
                  className="absolute flex items-center gap-2 sm:gap-4 pb-6"
                  style={{
                    left: imageFrame.left,
                    top: imageFrame.top + imageFrame.height + 8,
                    width: imageFrame.width,
                  }}
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(-1);
                    }}
                    aria-label="Previous image"
                    disabled={!prev}
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-sand/65 transition-colors duration-200 hover:bg-sand/10 hover:text-sand focus-visible:bg-sand/10 disabled:cursor-default disabled:opacity-25"
                  >
                    <Arrow dir="prev" />
                  </button>
                  <p className="min-w-0 flex-1 text-center text-sm leading-snug text-sand/85 sm:text-[0.95rem] pt-4">
                    {current.caption}
                  </p>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(1);
                    }}
                    aria-label="Next image"
                    disabled={!next}
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-sand/65 transition-colors duration-200 hover:bg-sand/10 hover:text-sand focus-visible:bg-sand/10 disabled:cursor-default disabled:opacity-25"
                  >
                    <Arrow dir="next" />
                  </button>
                </figcaption>
              )}
            </figure>
          </div>
        </div>
      )}
    </LightboxContext.Provider>
  );
}
