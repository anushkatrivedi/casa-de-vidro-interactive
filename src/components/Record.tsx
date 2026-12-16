import { Reveal } from "@/components/Reveal";
import { brand, record } from "@/lib/site";

const iconClass = "h-[18px] w-[18px]";

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={iconClass} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12.81 19.79 19.79 0 0 1 1.08 4.16 2 2 0 0 1 3.06 2h3a2 2 0 0 1 2 1.72c.13 1 .37 1.98.72 2.92a2 2 0 0 1-.45 2.11L7.09 10a16 16 0 0 0 6.91 6.91l1.27-1.27a2 2 0 0 1 2.11-.45c.94.35 1.92.59 2.92.72A2 2 0 0 1 22 17.92Z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={iconClass} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={iconClass} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" />
      <path d="m22 6-10 7L2 6" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={iconClass} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z" />
      <path d="M17.5 6.5h.01" />
    </svg>
  );
}

const actionClass =
  "grid h-11 w-11 place-items-center rounded-full border border-ink/15 text-ink-soft transition-colors duration-200 hover:border-ink/35 hover:text-ink focus-visible:border-ink/35 focus-visible:text-ink";

export function Record() {
  return (
    <section id="record" className="scroll-mt-24 bg-sand-deep pb-24 pt-16 sm:pt-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-10">
        <Reveal>
          <div className="flex flex-col gap-4 pb-6 pt-4 sm:flex-row sm:items-center sm:gap-4">
            <h2 className="font-display text-[clamp(2.1rem,4vw,3.3rem)] leading-[0.98]">
              Specifications
            </h2>
            <p className="archival text-ink-soft">
              For detailed specifications, submit your interest below
            </p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="mx-auto max-w-[920px]">
            <dl className="mt-2">
              {record.map((row) => (
                <div
                  key={row.term}
                  className="flex items-baseline justify-between gap-6 border-b border-ink/12 py-4"
                >
                  <dt className="archival text-ink-soft">{row.term}</dt>
                  <dd className="font-display text-[clamp(0.9rem,2vw,0.7rem)] italic text-terracotta-deep">
                    {row.detail}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex items-center justify-center gap-3">
            <a href={`tel:${brand.phone}`} aria-label="Call" title="Call" className={actionClass}>
              <PhoneIcon />
            </a>
            <a
              href={brand.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              title="WhatsApp"
              className={actionClass}
            >
              <WhatsAppIcon />
            </a>
            <a href={`mailto:${brand.email}`} aria-label="Email" title="Email" className={actionClass}>
              <MailIcon />
            </a>
            <a
              href={brand.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              title="Instagram"
              className={actionClass}
            >
              <InstagramIcon />
            </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
