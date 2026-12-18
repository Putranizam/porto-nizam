"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/data";
import { smoothScrollTo } from "@/lib/smoothScroll";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    e.preventDefault();
    setMenuOpen(false);
    smoothScrollTo(targetId, 650, 76);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, "top")}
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
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href.slice(1))}
              className="relative py-1 text-sm text-muted transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-foreground after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-200 after:ease-[cubic-bezier(0.22,1,0.36,1)] hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#kontak"
            onClick={(e) => handleNavClick(e, "kontak")}
            className="inline-flex items-center rounded-md border border-border-strong px-3.5 py-1.5 text-sm font-medium text-foreground transition-[color,border-color,background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-accent hover:bg-accent/5 hover:text-accent active:scale-[0.98]"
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
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground transition-[color,border-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-border-strong active:scale-95 md:hidden"
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile navigation panel (overlay so closing it never shifts scroll target) */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navigasi mobile"
          className="menu-enter absolute inset-x-0 top-full border-b border-border bg-background md:hidden"
        >
          <div className="mx-auto flex max-w-5xl flex-col px-5 py-4 sm:px-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href.slice(1))}
                className="border-b border-border py-3 text-sm text-muted transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#kontak"
              onClick={(e) => handleNavClick(e, "kontak")}
              className="mt-4 inline-flex w-full items-center justify-center rounded-md bg-accent px-4 py-2.5 text-sm font-medium text-[#09090B] transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-accent-hover active:scale-[0.98]"
            >
              Hubungi Saya
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
