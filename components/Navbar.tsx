"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/data";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          onClick={() => setMenuOpen(false)}
          className="font-mono text-base font-medium tracking-tight text-foreground transition-colors duration-150 hover:text-accent"
        >
          {SITE_CONFIG.brand}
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
              className="text-sm text-muted transition-colors duration-150 hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#kontak"
            className="inline-flex items-center rounded-md border border-border-strong px-3.5 py-1.5 text-sm font-medium text-foreground transition-colors duration-150 hover:border-accent hover:text-accent"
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
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground transition-colors duration-150 hover:border-border-strong md:hidden"
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile navigation panel */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navigasi mobile"
          className="border-t border-border bg-background md:hidden"
        >
          <div className="mx-auto flex max-w-5xl flex-col px-5 py-4 sm:px-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-border py-3 text-sm text-muted transition-colors duration-150 hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#kontak"
              onClick={() => setMenuOpen(false)}
              className="mt-4 inline-flex w-full items-center justify-center rounded-md bg-accent px-4 py-2.5 text-sm font-semibold text-[#09090B] transition-colors duration-150 hover:bg-accent-hover"
            >
              Hubungi Saya
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
