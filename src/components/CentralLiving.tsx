import { PlateCarousel } from "@/components/PlateCarousel";
import { SectionHeader } from "@/components/SectionHeader";
import { centralLivingPlates } from "@/lib/site";

export function CentralLiving() {
  return (
    <section
      id="central-living"
      className="scroll-mt-24 bg-sand pb-24 pt-16 sm:pt-20"
    >
      <SectionHeader
        numeral="III"
        title="Central Living"
        note="The heart of the Home"
      />
      <PlateCarousel
        plates={centralLivingPlates}
        sectionId="central-living"
        ariaLabel="Plate III — Central living"
      />
    </section>
  );
}
