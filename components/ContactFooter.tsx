import { Github, Instagram, Mail, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";

const SOCIAL_LINKS = [
  {
    label: "Email",
    href: SITE_CONFIG.email,
    icon: Mail,
    external: false,
  },
  {
    label: "GitHub",
    href: SITE_CONFIG.githubUrl,
    icon: Github,
    external: true,
  },
  {
    label: "Instagram",
    href: SITE_CONFIG.instagramUrl,
    icon: Instagram,
    external: true,
  },
];

export default function ContactFooter() {
  return (
    <footer id="kontak" className="border-t border-border">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 md:py-24">
        <p className="font-mono text-xs uppercase tracking-wider text-subtle sm:text-[13px]">
          06 / Kontak
        </p>

        <h2 className="mt-4 max-w-xl text-2xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Punya ide website yang ingin dibangun?
        </h2>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
          Diskusikan kebutuhanmu sekarang — konsultasi awal gratis tanpa
          komitmen.
        </p>

        <div className="mt-8">
          <a
            href={SITE_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-[#09090B] transition-colors duration-150 hover:bg-accent-hover"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Chat via WhatsApp
          </a>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          {SOCIAL_LINKS.map(({ label, href, icon: Icon, external }) => (
            <a
              key={label}
              href={href}
              {...(external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="inline-flex items-center gap-2 text-sm text-muted transition-colors duration-150 hover:text-foreground"
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{label}</span>
            </a>
          ))}
        </div>

        <div className="mt-14 border-t border-border pt-6">
          <p className="text-xs text-subtle">
            © 2026 {SITE_CONFIG.fullName}. Dibangun dengan Next.js &amp;
            Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}
