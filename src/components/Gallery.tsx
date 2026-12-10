import { PlateCarousel } from "@/components/PlateCarousel";
import { SectionHeader } from "@/components/SectionHeader";
import { livingPlates } from "@/lib/site";

export function Gallery() {
  return (
    <section id="gallery" className="bg-sand-deep pb-24 pt-16 sm:pt-20">
      <SectionHeader
        numeral="III"
        title="The Living Space"
        note="The four views"
      />
      <PlateCarousel
        plates={livingPlates}
        ariaLabel="Plate III — The living room"
        autoPlayMs={6000}
      />
    </section>
  );
}
