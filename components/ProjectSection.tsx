import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { CONCEPT_PROJECT, FEATURED_PROJECT } from "@/lib/data";

export default function ProjectSection() {
  return (
    <section id="proyek" className="border-t border-border">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 md:py-24">
        <ScrollReveal className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-xs font-medium uppercase tracking-wider text-subtle sm:text-[13px]">
            <span className="font-mono font-normal">03 /</span> Proyek Unggulan
          </h2>
          <p className="text-sm text-muted">
            Aplikasi web yang sudah rilis dan aktif digunakan.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={70}>
          <article className="overflow-hidden rounded-2xl border border-border bg-surface transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-border-strong">
            {/* Top project details */}
            <div className="grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:items-start lg:gap-10">
              <div className="lg:col-span-5">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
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

                <p className="mt-1.5 text-sm text-subtle">
                  {FEATURED_PROJECT.category}
                </p>

                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {FEATURED_PROJECT.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-border bg-background px-2.5 py-1 font-mono text-[11px] text-muted transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-border-strong hover:text-foreground"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-between gap-6 lg:col-span-7">
                <p className="text-sm leading-relaxed text-muted sm:text-[0.9375rem]">
                  {FEATURED_PROJECT.description}
                </p>

                <div className="mb-5 lg:mb-0">
                  <a
                    href={FEATURED_PROJECT.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-background px-4 py-2 text-sm font-medium text-foreground transition-[border-color,color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-accent hover:text-accent active:translate-y-0 active:scale-[0.98]"
                  >
                    Kunjungi Website
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>

            {/* Browser window preview */}
            <div className="border-t border-border bg-background/50 p-4 sm:p-6">
              <div className="group/preview overflow-hidden rounded-xl border border-border bg-background transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-border-strong">
                <div className="relative flex h-9 items-center justify-center border-b border-border bg-surface px-3">
                  <div
                    className="absolute left-3 flex items-center gap-1.5"
                    aria-hidden="true"
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-border-strong transition-colors duration-300 group-hover/preview:bg-subtle" />
                    <span className="h-2.5 w-2.5 rounded-full bg-border-strong transition-colors duration-300 group-hover/preview:bg-subtle" />
                    <span className="h-2.5 w-2.5 rounded-full bg-border-strong transition-colors duration-300 group-hover/preview:bg-subtle" />
                  </div>
                  <span className="text-xs text-subtle transition-colors duration-300 group-hover/preview:text-muted">
                    {FEATURED_PROJECT.domainLabel}
                  </span>
                </div>

                <div className="w-full overflow-hidden bg-background">
                  <Image
                    src={FEATURED_PROJECT.imageSrc}
                    alt={`Preview tampilan aplikasi web ${FEATURED_PROJECT.name}`}
                    width={FEATURED_PROJECT.imageWidth}
                    height={FEATURED_PROJECT.imageHeight}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 92vw, 960px"
                    className="block h-auto w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/preview:scale-[1.015]"
                  />
                </div>
              </div>
            </div>
          </article>
        </ScrollReveal>

        <ScrollReveal delay={100} className="mt-6">
          <article className="overflow-hidden rounded-2xl border border-border bg-surface transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-border-strong">
            {/* Top project details */}
            <div className="grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:items-start lg:gap-10">
              <div className="lg:col-span-5">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
                    {CONCEPT_PROJECT.name}
                  </h3>
                </div>

                <p className="mt-2">
                  <span className="inline-flex items-center rounded-sm border border-border bg-background px-2 py-0.5 font-mono text-[11px] font-normal tracking-wide text-muted">
                    {CONCEPT_PROJECT.badge}
                  </span>
                </p>

                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {CONCEPT_PROJECT.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-border bg-background px-2.5 py-1 font-mono text-[11px] text-muted transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-border-strong hover:text-foreground"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-7">
                <p className="text-sm leading-relaxed text-muted sm:text-[0.9375rem]">
                  {CONCEPT_PROJECT.description}
                </p>
              </div>
            </div>

            {/* Side-by-side mobile mockup preview */}
            <div className="border-t border-border bg-background/50 p-4 sm:p-6">
              <div className="rounded-xl border border-border bg-[#111113] p-4 sm:p-6">
                <div className="mx-auto grid max-w-2xl grid-cols-2 gap-3 sm:gap-4">
                  {CONCEPT_PROJECT.images.map((img) => (
                    <div
                      key={img.src}
                      className="group/mockup overflow-hidden rounded-lg border border-border bg-background transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-border-strong"
                    >
                      <div className="relative aspect-[9/19] w-full overflow-hidden">
                        <Image
                          src={img.src}
                          alt={img.alt}
                          fill
                          sizes="(max-width: 639px) 44vw, 310px"
                          className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/mockup:scale-[1.015]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </ScrollReveal>

        <ScrollReveal delay={140}>
          <p className="mt-5 text-center text-xs text-subtle sm:text-left sm:text-sm">
            Proyek-proyek web dan desain antarmuka lainnya sedang dalam tahap
            pengembangan.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
