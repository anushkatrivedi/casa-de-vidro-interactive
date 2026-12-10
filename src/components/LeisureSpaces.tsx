import { PlateCarousel } from "@/components/PlateCarousel";
import { SectionHeader } from "@/components/SectionHeader";
import { leisurePlates } from "@/lib/site";

export function LeisureSpaces() {
  return (
    <section id="leisure" className="bg-sand pb-24 pt-16 sm:pt-20">
      <SectionHeader numeral="V" title="Leisure Spaces" note="Seven views" />
      <PlateCarousel
        plates={leisurePlates}
        ariaLabel="Plate V — Leisure spaces"
      />
    </section>
  );
}
