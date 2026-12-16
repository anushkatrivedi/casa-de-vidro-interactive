import { PlateCarousel } from "@/components/PlateCarousel";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { centralLivingPlates } from "@/lib/site";

export function CentralLiving() {
  return (
    <section
      id="central-living"
      className="scroll-mt-24 bg-sand pb-10 pt-16 sm:pt-20"
    >
      <SectionHeader
        // numeral="III"
        title="Central Living"
        note="where everything naturally converges"
      />
      <Reveal variant="scale">
        <PlateCarousel
          plates={centralLivingPlates}
          sectionId="central-living"
          ariaLabel="A Play of Heights"
        />
      </Reveal>
    </section>
  );
}
