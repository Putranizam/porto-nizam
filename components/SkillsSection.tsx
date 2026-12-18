import ScrollReveal from "@/components/ScrollReveal";
import { SKILL_GROUPS } from "@/lib/data";

export default function SkillsSection() {
  return (
    <section id="keahlian" className="border-t border-border">
      <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16 md:py-24">
        <ScrollReveal className="mb-6 flex flex-col gap-2 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-xs font-medium uppercase tracking-wider text-subtle sm:text-[13px]">
            <span className="font-mono font-normal">02 /</span> Keahlian &amp;
            Teknologi
          </h2>
          <p className="text-sm text-muted">
            Teknologi dan tools yang biasa saya gunakan.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
          {SKILL_GROUPS.map((group, index) => (
            <ScrollReveal key={group.category} delay={index * 60}>
              <div className="h-full rounded-2xl border border-border bg-surface p-4 transition-[border-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-border-strong sm:p-6">
                <h3 className="text-sm font-medium text-foreground">
                  {group.category}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2 sm:mt-4">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-border bg-background px-2.5 py-1 font-mono text-xs text-muted transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-border-strong hover:text-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
