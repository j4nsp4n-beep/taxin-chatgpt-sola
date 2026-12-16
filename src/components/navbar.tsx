"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { href: "/#kako-poteka", label: "Pristop" },
  { href: "/#za-koga", label: "Za koga" },
  { href: "/ai-sistemi-os", label: "AI Sistemi OS" },
  { href: "/blog", label: "Blog" },
  { href: "/ocena-procesa", label: "Ocena procesa" },
  { href: "/o-nas", label: "O nas" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 18);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "border-b border-black/10 bg-white/80 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-2 px-3 sm:h-[72px] sm:gap-4 sm:px-6">
        <Link href="/" className="inline-flex shrink-0 items-center" aria-label="AI Sistemi">
          <img
            src="/brand/aisistemi-wordmark.png"
            alt="AI Sistemi"
            width={1265}
            height={281}
            className="h-auto w-[clamp(7.25rem,34vw,8.5rem)] sm:h-12 sm:w-auto"
          />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-[#555] transition hover:text-[#111]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/pregled-procesa"
          className="w-[9.5rem] shrink-0 rounded-full bg-[#ff5722] px-3 py-2 text-center text-xs font-semibold leading-tight text-white transition hover:bg-[#ff4500] sm:w-auto sm:px-4 sm:text-sm sm:leading-normal"
        >
          Pregled procesa
        </Link>
      </div>
    </header>
  );
}
