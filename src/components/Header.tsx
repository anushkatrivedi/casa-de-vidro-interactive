"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { assetPath, brand, nav } from "@/lib/site";

export function Header() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`site-header fixed inset-x-0 top-0 z-40 ${visible ? "is-visible is-scrolled" : "is-hidden"}`}
      aria-hidden={!visible}
      inert={!visible}
    >
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-4 sm:px-8">
        <a href="#top" className="group flex items-center">
          <Image
            src={assetPath(brand.logo.src)}
            alt={brand.logo.alt}
            width={brand.logo.width}
            height={brand.logo.height}
            priority
            className="h-10 w-auto sm:h-11"
          />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="archival link-line text-ink-soft transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#viewing"
          className="archival inline-flex min-h-11 items-center gap-2 bg-terracotta-deep px-4 text-sand transition-colors hover:bg-leaf-deep sm:px-5"
        >
          Viewing
        </a>
      </div>
    </header>
  );
}
