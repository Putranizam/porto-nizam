import ScrollReveal from "@/components/ScrollReveal";

export default function AboutSection() {
  return (
    <section id="tentang" className="border-t border-border">
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 px-5 py-16 sm:px-8 md:grid-cols-12 md:gap-8 md:py-24">
        <ScrollReveal className="md:col-span-4">
          <h2 className="text-xs font-medium uppercase tracking-wider text-subtle sm:text-[13px]">
            <span className="font-mono font-normal">01 /</span> Tentang Saya
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={70} className="md:col-span-8">
          <p className="text-base leading-[1.8] text-foreground sm:text-[1.0625rem]">
            Saya mahasiswa Universitas Brawijaya sekaligus pengembang web yang
            fokus pada solusi digital yang bersih, fungsional, dan mudah
            dikembangkan. Berpengalaman membangun aplikasi web secara
            end-to-end—dari perancangan antarmuka di Figma hingga deployment ke
            server dan manajemen domain kustom.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
