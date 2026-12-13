import { PlateCarousel } from "@/components/PlateCarousel";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { leisurePlates } from "@/lib/site";

export function LeisureSpaces() {
  return (
    <section id="leisure" className="scroll-mt-24 bg-sand pb-10 pt-16 sm:pt-20">
      <SectionHeader 
      // numeral="V" 
      title="Gather & Unwind" 
      note="Experience leisure in all it's forms" />
      <Reveal variant="scale">
        <PlateCarousel
          plates={leisurePlates}
          sectionId="leisure"
          ariaLabel="Plate V — Leisure spaces"
        />
      </Reveal>
    </section>
  );
}
