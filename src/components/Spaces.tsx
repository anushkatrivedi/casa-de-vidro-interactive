import { PlateCarousel } from "@/components/PlateCarousel";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { spacePlates } from "@/lib/site";

export function Spaces() {
  return (
    <section id="spaces" className="scroll-mt-24 bg-sand-deep pb-24 pt-10 sm:pt-20">
      <SectionHeader 
      // numeral="VI" 
      title="The Rooms" 
      note="Bedrooms that inspire Luxury" />
      <Reveal variant="scale">
        <PlateCarousel
          plates={spacePlates}
          sectionId="spaces"
          ariaLabel="Plate VI — The rooms"
        />
      </Reveal>
    </section>
  );
}
