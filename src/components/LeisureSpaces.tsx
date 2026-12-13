import { PlateCarousel } from "@/components/PlateCarousel";
import { SectionHeader } from "@/components/SectionHeader";
import { leisurePlates } from "@/lib/site";

export function LeisureSpaces() {
  return (
    <section id="leisure" className="scroll-mt-24 bg-sand pb-24 pt-16 sm:pt-20">
      <SectionHeader 
      // numeral="V" 
      title="Leisure Spaces" 
      note="Experience leisure in all it's forms" />
      <PlateCarousel
        plates={leisurePlates}
        sectionId="leisure"
        ariaLabel="Plate V — Leisure spaces"
      />
    </section>
  );
}
