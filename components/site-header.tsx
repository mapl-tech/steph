"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BUSINESS } from "@/lib/config";

const NAV = [
  { label: "The menu", href: "/#menu" },
  { label: "Finishes", href: "/#finishes" },
  { label: "The studio", href: "/#studio" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled
          ? "border-b border-ink/10 bg-milk/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:h-[72px] sm:px-8">
        <Link
          href="/"
          className={`font-display text-xl tracking-tight transition-colors duration-500 sm:text-[1.4rem] ${
            scrolled ? "text-ink" : "text-milk"
          }`}
        >
          {BUSINESS.name}
        </Link>

        <nav className="hidden items-center gap-9 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`py-2 text-base font-medium transition-colors duration-300 hover:text-plum ${
                scrolled ? "text-ink/70" : "text-milk/75 hover:text-blush"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/book"
          className={`btn-glaze rounded-full px-5 py-2.5 text-base font-semibold transition-colors duration-500 ${
            scrolled
              ? "bg-plum text-milk hover:bg-plum-deep"
              : "border border-milk/40 text-milk hover:border-milk"
          }`}
        >
          Book Now
        </Link>
      </div>
    </header>
  );
}
