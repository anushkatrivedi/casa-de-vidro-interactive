import { PlateCarousel } from "@/components/PlateCarousel";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { housePlates } from "@/lib/site";

export function House() {
  return (
    <section id="house" className="scroll-mt-24 bg-sand-deep pb-24 pt-16 sm:pt-20">
      <SectionHeader
        numeral="II"
        title="The House"
        note="Phase II — The exterior"
      />

      <Reveal variant="scale">
        <PlateCarousel plates={housePlates} sectionId="house" ariaLabel="Plate II — The house" />
      </Reveal>

      <Reveal className="mx-auto mt-14 max-w-[1200px] px-5 pt-1 text-center sm:px-10">
        <p className="text-[clamp(1.1rem,1.8vw,1.35rem)] leading-relaxed text-ink-soft">
          At Casa de Vidro, your home is as expansive as your mind. Origami
          roofs encompass you, yet the inside of the house remains minimal and
          functional.
        </p>
      </Reveal>
    </section>
  );
}
