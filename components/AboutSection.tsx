export default function AboutSection() {
  return (
    <section id="tentang" className="border-t border-border">
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 px-5 py-16 sm:px-8 md:grid-cols-12 md:gap-8 md:py-24">
        <div className="md:col-span-4">
          <h2 className="font-mono text-xs uppercase tracking-wider text-subtle sm:text-[13px]">
            01 / Tentang
          </h2>
        </div>
        <div className="md:col-span-8">
          <p className="text-base leading-[1.8] text-foreground sm:text-[1.0625rem]">
            Saya adalah mahasiswa Universitas Brawijaya sekaligus pengembang web
            yang fokus pada solusi digital yang bersih, fungsional, dan mudah
            dikembangkan. Berpengalaman membangun aplikasi web secara
            end-to-end—dari perancangan antarmuka di Figma hingga deployment ke
            server dan manajemen domain kustom. Saya biasa memadukan backend
            yang stabil dengan tampilan antarmuka yang modern, sehingga produk
            yang saya buat nyaman digunakan di layar HP maupun desktop.
          </p>
        </div>
      </div>
    </section>
  );
}
