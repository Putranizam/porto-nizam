"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/data";
import { smoothScrollTo } from "@/lib/smoothScroll";

const SECTION_IDS = ["tentang", "keahlian", "proyek", "layanan", "kontak"];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      if (window.scrollY < 160) {
        setActiveId("");
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const elements = SECTION_IDS.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.history.replaceState(null, "", "/");
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    e.preventDefault();
    setMenuOpen(false);
    smoothScrollTo(targetId, 650, 76);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-colors duration-300 ${
        scrolled
          ? "border-[#27272A]/60 bg-[#09090B]/80 backdrop-blur-md"
          : "border-transparent bg-[#09090B]"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          onClick={handleLogoClick}
          className="text-xl font-semibold tracking-tight text-foreground transition-opacity duration-200 hover:opacity-80"
          aria-label="Nizam. — Kembali ke atas"
        >
          Nizam<span className="text-accent">.</span>
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const id = link.href.slice(1);
            const isActive = activeId === id;

            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, id)}
                aria-current={isActive ? "location" : undefined}
                className={`relative py-1 text-sm transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive
                    ? "font-medium text-[#F4F4F5]"
                    : "text-[#71717A] hover:text-[#D4D4D8]"
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <a
            href="#kontak"
            onClick={(e) => handleNavClick(e, "kontak")}
            aria-current={activeId === "kontak" ? "location" : undefined}
            className={`inline-flex items-center rounded-md border px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 ${
              activeId === "kontak"
                ? "border-accent text-[#F4F4F5]"
                : "border-border-strong text-[#D4D4D8] hover:border-accent hover:text-[#F4F4F5]"
            }`}
          >
            Hubungi Saya
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground transition-colors duration-200 hover:border-border-strong md:hidden"
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile navigation panel (overlay so closing it never shifts scroll target) */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navigasi mobile"
          className="menu-enter absolute inset-x-0 top-full border-b border-border bg-[#09090B]/95 backdrop-blur-md md:hidden"
        >
          <div className="mx-auto flex max-w-5xl flex-col px-5 py-4 sm:px-8">
            {NAV_LINKS.map((link) => {
              const id = link.href.slice(1);
              const isActive = activeId === id;

              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`border-b border-border py-3 text-sm transition-colors duration-200 ${
                    isActive
                      ? "font-medium text-[#F4F4F5]"
                      : "text-[#71717A] hover:text-[#D4D4D8]"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href="#kontak"
              onClick={(e) => handleNavClick(e, "kontak")}
              className="mt-4 inline-flex w-full items-center justify-center rounded-md bg-accent px-4 py-2.5 text-sm font-medium text-[#09090B] transition-colors duration-200 hover:bg-accent-hover"
            >
              Hubungi Saya
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
