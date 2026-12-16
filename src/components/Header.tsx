"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { assetPath, brand, nav } from "@/lib/site";

function MenuIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 5l7 7-7 7" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    >
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

export function Header() {
  const [heroVisible, setHeroVisible] = useState(true);
  const [scrollingUp, setScrollingUp] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastScrollY = useRef(0);
  const scrollDirection = useRef<"up" | "down" | null>(null);

  const visible = !heroVisible && scrollingUp;

  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setHeroVisible(entry.isIntersecting);
        if (entry.isIntersecting) setMenuOpen(false);
      },
      { threshold: 0 }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastScrollY.current;
      if (Math.abs(delta) < 8) return;

      const nextDirection = delta > 0 ? "down" : "up";
      if (nextDirection !== scrollDirection.current) {
        scrollDirection.current = nextDirection;
        setScrollingUp(nextDirection === "up");
      }
      lastScrollY.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (menuOpen && !dialog.open) {
      dialog.showModal();
      closeButtonRef.current?.focus();
    } else if (!menuOpen && dialog.open) {
      dialog.close();
    }
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    const media = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (media.matches) setMenuOpen(false);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [menuOpen]);

  return (
    <>
      <header
        className={`site-header fixed inset-x-0 top-0 z-40 ${visible ? "is-visible is-scrolled" : "is-hidden"}`}
        aria-hidden={!visible}
        inert={!visible}
      >
        <div className="relative mx-auto grid h-16 max-w-[1400px] grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-6 xl:px-8">
          <div className="col-start-1 flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="grid h-11 w-11 place-items-center text-ink transition-colors hover:bg-ink/5 lg:hidden"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <MenuIcon />
            </button>

            <a
              href="#top"
              className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center lg:static lg:translate-x-0 lg:translate-y-0"
            >
              <Image
                src={assetPath(brand.logo.src)}
                alt={brand.logo.alt}
                width={brand.logo.width}
                height={brand.logo.height}
                priority
                className="h-11 w-auto"
              />
            </a>
          </div>

          <nav
            aria-label="Primary"
            className="col-start-2 hidden justify-self-center items-center gap-3 lg:flex xl:gap-7"
          >
            {nav
              .filter((item) => item.href !== "#viewing")
              .map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="nav-link link-line text-ink-soft transition-colors hover:text-ink"
                >
                  {item.label}
                </a>
              ))}
          </nav>

          <div className="col-start-3 flex items-center justify-self-end gap-2">
            <a
              href="#viewing"
              className="archival inline-flex min-h-11 shrink-0 items-center gap-2 bg-terracotta-deep px-2 text-sand transition-colors hover:bg-leaf-deep sm:px-5"
            >
              Viewing
            </a>
          </div>
        </div>
      </header>

      <dialog
        ref={dialogRef}
        id="mobile-menu"
        aria-label="Site menu"
        onClose={() => setMenuOpen(false)}
        className="inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden border-0 bg-sand p-0 text-ink backdrop:bg-ink/40 lg:hidden"
      >
        <div className="flex h-dvh flex-col">
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-ink/10 px-4 sm:px-6">
            <a
              href="#top"
              onClick={() => setMenuOpen(false)}
              className="flex items-center"
            >
              <Image
                src={assetPath(brand.logo.src)}
                alt={brand.logo.alt}
                width={brand.logo.width}
                height={brand.logo.height}
                className="h-10 w-auto"
              />
            </a>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setMenuOpen(false)}
              className="grid h-11 w-11 place-items-center text-ink transition-colors hover:bg-ink/5"
              aria-label="Close menu"
            >
              <CloseIcon />
            </button>
          </div>

          <nav
            aria-label="Mobile"
            className="flex-1 overflow-y-auto overscroll-contain px-5 pb-10 pt-4 sm:px-8"
          >
            <ul>
              {nav.map((item, i) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="group flex items-baseline gap-4 border-b border-ink/10 py-3 text-ink transition-colors hover:text-terracotta-deep"
                  >
                    <span className="archival w-7 shrink-0 text-ink-soft">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-[clamp(2rem,7vw,3rem)] leading-none">
                      {item.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </dialog>
    </>
  );
}
