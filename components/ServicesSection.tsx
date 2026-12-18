import ScrollReveal from "@/components/ScrollReveal";
import { SERVICES } from "@/lib/data";

export default function ServicesSection() {
  return (
    <section id="layanan" className="border-t border-border">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 md:py-24">
        <ScrollReveal className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-xs font-medium uppercase tracking-wider text-subtle sm:text-[13px]">
            <span className="font-mono font-normal">04 /</span> Layanan
          </h2>
          <p className="text-sm text-muted">
            Solusi web praktis untuk kebutuhan bisnis maupun proyek personal.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {SERVICES.map((service, index) => (
            <ScrollReveal key={service.number} delay={index * 60}>
              <div className="h-full rounded-2xl border border-border bg-surface p-6 transition-[border-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-border-strong sm:p-7">
                <span className="font-mono text-xs text-subtle">
                  {service.number}
                </span>
                <h3 className="mt-3 text-lg font-medium tracking-tight text-foreground">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
