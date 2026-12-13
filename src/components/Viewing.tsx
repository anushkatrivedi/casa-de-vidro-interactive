import { Reveal } from "@/components/Reveal";
import { ViewingForm } from "@/components/ViewingForm";
import { brand, nav } from "@/lib/site";

export function Viewing() {
  return (
    <section
      id="viewing"
      className="relative border-t border-ink/10 bg-terracotta-deep text-cream"
    >
      <div className="mx-auto max-w-[1200px] px-5 py-24 sm:px-10 sm:py-32 lg:py-40">
        <Reveal>
          <p className="archival text-cream/70">The viewing</p>
          <h2 className="mt-5 max-w-[16ch] font-display text-[clamp(2.6rem,6vw,5.2rem)] leading-[0.98] tracking-[-0.015em]">
            Arrange a private viewing.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,34rem)] lg:items-start lg:gap-16">
          <Reveal delay={140}>
            <p className="max-w-[26rem] leading-relaxed text-cream/80">
              This page is a showcase for the Mansion. The full dossier — drawings, the site,
              and the house in plan and section — is available on request.
            </p>
            <p className="archival mt-8 text-cream/50">Tell us how to reach you</p>
          </Reveal>

          <Reveal delay={220}>
            <ViewingForm />
          </Reveal>
        </div>
      </div>

      <footer className="border-t border-cream/15">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <p className="font-brand text-xl">{brand.name}</p>
          <p className="max-w-[26rem] text-sm text-cream/65">{brand.tagline}</p>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="archival text-cream/65 transition-colors hover:text-cream"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="border-t border-cream/10">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-2 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-10">
            <p className="archival text-cream/50">
              {brand.latin}
            </p>
            <p className="archival text-cream/50">
              © {new Date().getFullYear()} {brand.name}
            </p>
          </div>
        </div>
      </footer>
    </section>
  );
}
