import { WORKFLOW_STEPS } from "@/lib/data";

export default function WorkflowSection() {
  return (
    <section id="alur-kerja" className="border-t border-border">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 md:py-24">
        <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-mono text-xs uppercase tracking-wider text-subtle sm:text-[13px]">
            05 / Alur Kerja
          </h2>
          <p className="text-sm text-muted">
            Proses transparan dari diskusi awal hingga website siap online.
          </p>
        </div>

        <ol className="grid grid-cols-1 gap-8 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {WORKFLOW_STEPS.map((step) => (
            <li key={step.number} className="flex flex-col">
              <span className="font-mono text-sm font-medium text-subtle">
                {step.number}.
              </span>
              <h3 className="mt-2.5 text-base font-medium tracking-tight text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
