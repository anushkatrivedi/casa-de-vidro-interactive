import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { assetPath, brand, heroPlate } from "@/lib/site";

function Arrow() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14m-5-5 5 5-5 5" />
    </svg>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-ink lg:min-h-[105svh]"
    >
      <ResponsiveImage
        src={heroPlate.src}
        alt={heroPlate.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,rgba(20,16,12,0.5),rgba(20,16,12,0.18)_55%,transparent_80%)]"
      />

      <div className="relative z-10 mx-auto flex min-h-[29rem] w-full max-w-[1400px] flex-col items-center justify-center gap-6 px-5 py-16 text-center text-cream sm:min-h-[38rem] sm:px-10 sm:py-20 lg:h-[100svh] lg:py-24">
        <div className="flex flex-col items-center gap-4 lg:gap-5">
          <Reveal delay={80} className="w-[clamp(7rem,16vw,12rem)]">
            <Image
              src={assetPath(brand.encantoLogo.src)}
              alt={brand.encantoLogo.alt}
              width={brand.encantoLogo.width}
              height={brand.encantoLogo.height}
              priority
              className="h-auto w-full brightness-0 invert drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]"
            />
          </Reveal>

          <Reveal
            delay={140}
            className="w-[min(70vw,22rem)] lg:w-[min(44vw,33rem)]"
          >
            <h1>
              <span className="sr-only">{brand.name}</span>
              <Image
                src={assetPath(brand.logo.src)}
                alt=""
                width={brand.logo.width}
                height={brand.logo.height}
                priority
                className="h-auto w-full brightness-0 invert drop-shadow-[0_2px_16px_rgba(0,0,0,0.5)]"
              />
            </h1>
          </Reveal>
        </div>

        <Reveal delay={420} className="pt-5">
          <a
            href="#viewing"
            className="archival inline-flex w-fit min-h-11 items-center gap-1.5 px-5 text-shadow-[0_2px_3px_rgba(0,0,0,0.5)] text-sand transition-colors hover:bg-leaf-deep"
          >
            {brand.cta}
            <Arrow />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
