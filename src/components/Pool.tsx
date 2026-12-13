import { PlateCarousel } from "@/components/PlateCarousel";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { poolPlates } from "@/lib/site";

export function Pool() {
  return (
    <section id="pool" className="scroll-mt-24 bg-sand-deep pb-24 pt-16 sm:pt-20">
      <SectionHeader 
      // numeral="IV" 
      title="The Pool" 
      note="The splash zone" />
      <Reveal variant="scale">
        <PlateCarousel
          plates={poolPlates}
          sectionId="pool"
          ariaLabel="Plate IV — The pool"
          autoPlayMs={6000}
        />
      </Reveal>
    </section>
  );
}
