"use client";

import Image from "next/image";
import { ArrowDown, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";
import { smoothScrollTo } from "@/lib/smoothScroll";

export default function Hero() {
  const handleScrollClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    e.preventDefault();
    smoothScrollTo(targetId, 650, 76);
  };

  return (
    <section
      id="top"
      className="mx-auto max-w-5xl px-5 pt-6 pb-10 sm:px-8 sm:pt-10 sm:pb-12 md:pt-24 md:pb-28"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-10 lg:gap-12">
        {/* Left column: text & CTAs */}
        <div className="order-2 min-w-0 flex-1 md:order-1">
          <div
            style={{ animationDelay: "0ms" }}
            className="hero-enter inline-flex items-center gap-2.5 text-sm text-muted"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full bg-accent"
            />
            <span>{SITE_CONFIG.status}</span>
          </div>

          <h1
            style={{ animationDelay: "70ms" }}
            className="hero-enter mt-3 max-w-3xl text-balance text-[1.875rem] font-medium leading-[1.15] tracking-tight text-foreground sm:text-4xl md:mt-6 md:text-5xl lg:text-[52px]"
          >
            {SITE_CONFIG.fullName}.
            <span className="mt-1 block text-balance font-medium text-muted md:mt-2">
              {SITE_CONFIG.role}.
            </span>
          </h1>

          <p
            style={{ animationDelay: "140ms" }}
            className="hero-enter mt-3 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base md:mt-6 md:text-lg"
          >
            Saya membantu bisnis, UMKM, dan kreator membangun website yang cepat,
            responsif, dan siap pakai — mulai dari landing page hingga sistem
            aplikasi berbasis web.
          </p>

          <div
            style={{ animationDelay: "210ms" }}
            className="hero-enter mt-4 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-4 md:mt-8"
          >
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-medium text-[#09090B] transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-accent-hover active:translate-y-0 active:scale-[0.98]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Chat WhatsApp
            </a>
            <a
              href="#proyek"
              onClick={(e) => handleScrollClick(e, "proyek")}
              className="group inline-flex items-center justify-center gap-2 rounded-md border border-border-strong bg-transparent px-5 py-3 text-sm font-medium text-foreground transition-[border-color,background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-foreground hover:bg-surface active:translate-y-0 active:scale-[0.98]"
            >
              Lihat Proyek
              <ArrowDown
                className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Right column: profile photo (top on mobile) */}
        <div
          style={{ animationDelay: "120ms" }}
          className="hero-enter order-1 md:order-2 md:shrink-0"
        >
          <div className="relative aspect-[4/5] w-44 overflow-hidden rounded-2xl border border-border bg-surface transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-border-strong sm:w-52 md:w-72 lg:w-80">
            <Image
              src="/profile.jpg"
              alt={`Foto profil ${SITE_CONFIG.fullName}`}
              fill
              priority
              sizes="(max-width: 639px) 440px, (max-width: 767px) 520px, (max-width: 1023px) 720px, 800px"
              className="object-cover object-center origin-[54%_62%] scale-[2.5] contrast-[1.03]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
