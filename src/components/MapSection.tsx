"use client";

import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { useLightbox } from "@/components/Lightbox";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { mapPlate } from "@/lib/site";

const MAP_LABEL = "The setting";
const MAP_CAPTION = "Siolim, Goa — where the house stands";

export function MapSection() {
  const { openFromSection } = useLightbox();

  return (
    <section id="location" className="scroll-mt-24 bg-sand pb-10 pt-16 sm:pt-20">
      <SectionHeader 
      // numeral="I" 
      title="The Location" 
      note="Siolim, Goa" />
      <Reveal className="mx-auto mt-2 max-w-[1200px] px-5 pt-1 text-center sm:px-4">
        <p className="text-[clamp(1.1rem,1.8vw,1.35rem)] leading-relaxed text-ink-soft pb-4">
          Nestled in lush Siolim, placing North Goa’s beaches and dining minutes away while keeping the rush at bay.
        </p>
      </Reveal>
      <Reveal variant="scale" className="mt-2">
        <figure className="mx-auto max-w-[1200px] px-0 sm:px-10">
          <button
            type="button"
            onClick={() => openFromSection("location", 0)}
            aria-label={`Open ${MAP_LABEL} — ${MAP_CAPTION}, full screen`}
            className="group relative mx-auto block w-full cursor-zoom-in sm:max-w-[860px]"
          >
            <div className="relative aspect-[3/2] overflow-hidden">
              <ResponsiveImage
                src={mapPlate.src}
                alt={mapPlate.alt}
                fill
                sizes="(min-width: 1024px) 860px, 100vw"
                className="object-contain transition-transform duration-700 group-hover:scale-[1.01]"
              />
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
            </div>
          </button>
          <figcaption className="flex flex-col gap-1 border-b border-ink/15 px-5 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:px-1">
            <span className="archival text-ink-soft">{MAP_LABEL}</span>
            <span className="text-ink-soft">{MAP_CAPTION}</span>
          </figcaption>
        </figure>
      </Reveal>
    </section>
  );
}
