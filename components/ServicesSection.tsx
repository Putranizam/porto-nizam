import { SERVICES } from "@/lib/data";

export default function ServicesSection() {
  return (
    <section id="layanan" className="border-t border-border">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 md:py-24">
        <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-mono text-xs uppercase tracking-wider text-subtle sm:text-[13px]">
            04 / Layanan
          </h2>
          <p className="text-sm text-muted">
            Solusi web praktis untuk kebutuhan bisnis maupun proyek personal.
          </p>
        </div>

        <div className="grid grid-cols-1 border-l border-t border-border md:grid-cols-2">
          {SERVICES.map((service) => (
            <div
              key={service.number}
              className="border-r border-b border-border p-6 transition-colors duration-150 hover:bg-surface/60 sm:p-8"
            >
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
          ))}
        </div>
      </div>
    </section>
  );
}
