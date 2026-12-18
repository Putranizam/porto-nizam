import { SKILL_GROUPS } from "@/lib/data";

export default function SkillsSection() {
  return (
    <section id="keahlian" className="border-t border-border">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 md:py-24">
        <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-mono text-xs uppercase tracking-wider text-subtle sm:text-[13px]">
            02 / Keahlian
          </h2>
          <p className="text-sm text-muted">
            Teknologi dan tools yang biasa saya gunakan sehari-hari.
          </p>
        </div>

        <div className="divide-y divide-border border-y border-border">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className="grid grid-cols-1 gap-3 py-5 transition-colors duration-150 hover:bg-surface/60 md:grid-cols-12 md:items-center md:gap-8 md:px-3"
            >
              <h3 className="text-sm font-medium text-foreground md:col-span-4">
                {group.category}
              </h3>
              <ul className="flex flex-wrap gap-2 md:col-span-8">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
