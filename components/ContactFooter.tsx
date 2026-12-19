"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Mail, MessageCircle } from "lucide-react";
import Reveal from "@/components/Reveal";
import { SITE_CONFIG } from "@/lib/data";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const EXTERNAL_LINKS = [
  {
    label: "GitHub",
    href: SITE_CONFIG.githubUrl,
    icon: GitHubIcon,
  },
  {
    label: "Instagram",
    href: SITE_CONFIG.instagramUrl,
    icon: InstagramIcon,
  },
];

export default function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.emailLabel);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = SITE_CONFIG.emailLabel;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <footer id="kontak" className="border-t border-[#18181B]">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <p className="text-xl font-medium tracking-tight text-foreground sm:text-2xl">
            Punya ide website yang ingin dibangun?{" "}
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-accent transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-accent-hover"
            >
              Hubungi Saya
              <ArrowUpRight
                className="h-5 w-5 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </p>
        </Reveal>

        <Reveal delay={60}>
          <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3 sm:flex sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-3">
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted transition-[color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-px hover:text-foreground"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={
                copied
                  ? "Alamat email tersalin"
                  : `Salin alamat email ${SITE_CONFIG.emailLabel}`
              }
              className={`inline-flex cursor-pointer items-center gap-2 text-sm transition-colors duration-200 ${
                copied
                  ? "font-mono text-xs text-accent"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {copied ? (
                <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span>{copied ? "Tersalin ✓" : "Email"}</span>
            </button>

            {EXTERNAL_LINKS.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted transition-[color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-px hover:text-foreground"
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-10 border-t border-border pt-6">
            <p className="text-xs text-subtle">
              © 2026 {SITE_CONFIG.fullName}.
            </p>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
