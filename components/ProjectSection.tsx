import { ArrowUpRight } from "lucide-react";
import { FEATURED_PROJECT } from "@/lib/data";

export default function ProjectSection() {
  return (
    <section id="proyek" className="border-t border-border">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 md:py-24">
        <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-mono text-xs uppercase tracking-wider text-subtle sm:text-[13px]">
            03 / Proyek Unggulan
          </h2>
          <p className="text-sm text-muted">
            Studi kasus aplikasi web yang sudah rilis publik.
          </p>
        </div>

        <article className="overflow-hidden rounded-md border border-border bg-surface/40">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left column: 16:10 screenshot placeholder */}
            <div className="flex flex-col justify-center border-b border-border bg-surface p-5 sm:p-6 lg:col-span-6 lg:border-r lg:border-b-0">
              <div className="flex aspect-[16/10] w-full flex-col overflow-hidden rounded-md border border-border bg-background">
                {/* Minimal browser bar */}
                <div className="flex h-8 shrink-0 items-center gap-2 border-b border-border px-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-border-strong" />
                    <span className="h-2 w-2 rounded-full bg-border-strong" />
                    <span className="h-2 w-2 rounded-full bg-border-strong" />
                  </div>
                  <div className="ml-2 flex-1 truncate rounded-sm border border-border px-2 py-0.5 font-mono text-[10px] text-subtle">
                    {FEATURED_PROJECT.domainLabel}
                  </div>
                </div>

                {/* Wireframe preview area — ganti blok ini dengan <img src="/axiova.png" alt="Preview Axiova" className="h-full w-full object-cover object-top" /> */}
                <div className="relative flex flex-1 flex-col items-center justify-center p-5 text-center">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-4 flex flex-col justify-between opacity-35"
                  >
                    <div className="flex items-center justify-between">
                      <span className="h-2 w-14 rounded-sm border border-border-strong" />
                      <div className="flex gap-1.5">
                        <span className="h-2 w-8 rounded-sm border border-border" />
                        <span className="h-2 w-8 rounded-sm border border-border" />
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <span className="col-span-2 h-8 rounded-sm border border-dashed border-border" />
                      <span className="h-8 rounded-sm border border-dashed border-border" />
                    </div>
                  </div>
                  <p className="relative z-10 max-w-xs font-mono text-xs leading-relaxed text-subtle">
                    {FEATURED_PROJECT.screenshotHint}
                  </p>
                </div>
              </div>
            </div>

            {/* Right column: project details */}
            <div className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-2xl font-semibold tracking-tight text-foreground">
                    {FEATURED_PROJECT.name}
                  </h3>
                  <span className="inline-flex items-center gap-1.5 rounded-sm border border-accent/40 bg-accent/10 px-2 py-0.5 font-mono text-[11px] font-medium tracking-wider text-accent">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-accent"
                    />
                    {FEATURED_PROJECT.status}
                  </span>
                </div>

                <p className="mt-1.5 font-mono text-xs text-subtle">
                  {FEATURED_PROJECT.category}
                </p>

                <p className="mt-5 text-sm leading-relaxed text-muted sm:text-[0.9375rem]">
                  {FEATURED_PROJECT.description}
                </p>

                <div className="mt-6">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-subtle">
                    Key Highlights
                  </p>
                  <ul className="mt-3 space-y-2">
                    {FEATURED_PROJECT.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm leading-snug text-foreground"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-px w-2.5 shrink-0 bg-accent"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <ul className="flex flex-wrap gap-1.5">
                    {FEATURED_PROJECT.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-sm border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-muted"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-7 pt-6 border-t border-border">
                <a
                  href={FEATURED_PROJECT.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors duration-150 hover:border-accent hover:text-accent"
                >
                  Kunjungi Website
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </article>

        <p className="mt-5 text-center font-mono text-xs text-subtle sm:text-left">
          Proyek-proyek web dan desain antarmuka lainnya sedang dalam tahap
          pengembangan.
        </p>
      </div>
    </section>
  );
}
