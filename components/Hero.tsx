import { ArrowDown, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";

export default function Hero() {
  return (
    <section
      id="top"
      className="mx-auto max-w-5xl px-5 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-24 md:pt-28 md:pb-28"
    >
      <div className="inline-flex items-center gap-2.5 font-mono text-xs tracking-wide text-muted sm:text-[13px]">
        <span
          aria-hidden="true"
          className="h-2 w-2 shrink-0 rounded-full bg-accent"
        />
        <span>{SITE_CONFIG.status}</span>
      </div>

      <h1 className="mt-6 max-w-3xl text-[2rem] font-semibold leading-[1.15] tracking-tight text-foreground sm:text-5xl md:text-[3.5rem]">
        {SITE_CONFIG.fullName}.
        <span className="mt-2 block text-muted">{SITE_CONFIG.role}.</span>
      </h1>

      <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
        Saya membantu bisnis, UMKM, dan kreator membangun website yang cepat,
        responsif, dan siap pakai — mulai dari landing page hingga sistem
        aplikasi berbasis web.
      </p>

      <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
        <a
          href={SITE_CONFIG.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-[#09090B] transition-colors duration-150 hover:bg-accent-hover"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Chat WhatsApp
        </a>
        <a
          href="#proyek"
          className="inline-flex items-center justify-center gap-2 rounded-md border border-border-strong bg-transparent px-5 py-3 text-sm font-medium text-foreground transition-colors duration-150 hover:border-foreground hover:bg-surface"
        >
          Lihat Proyek
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
