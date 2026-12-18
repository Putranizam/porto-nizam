export const SITE_CONFIG = {
  brand: "nizam.",
  fullName: "Muhammad Nizam Putra Rasya",
  role: "Full-Stack Web Developer",
  status: "tersedia untuk freelance • malang, id",
  // Ganti placeholder kontak di bawah dengan akun/nomor aktif
  whatsappUrl: "https://wa.me/628xxxxxxxxxx",
  email: "mailto:email@domainkamu.com",
  githubUrl: "https://github.com/username",
  instagramUrl: "https://instagram.com/username",
};

export const NAV_LINKS = [
  { label: "Tentang", href: "#tentang" },
  { label: "Keahlian", href: "#keahlian" },
  { label: "Proyek", href: "#proyek" },
  { label: "Layanan", href: "#layanan" },
];

export interface SkillGroup {
  category: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Frontend & Styling",
    items: ["HTML", "JavaScript", "Tailwind CSS", "Next.js"],
  },
  {
    category: "Backend & Server",
    items: ["Node.js", "Express.js", "PHP"],
  },
  {
    category: "Bahasa Lainnya",
    items: ["Python", "Dart", "Java"],
  },
  {
    category: "Tools & Deployment",
    items: ["GitHub", "Vercel", "Cloud Firestore", "Figma", "Canva"],
  },
];

export const FEATURED_PROJECT = {
  name: "Axiova",
  status: "LIVE",
  category: "Web Application & Chatbot",
  description:
    "Aplikasi web interaktif yang dilengkapi fitur chatbot untuk memberikan pengalaman percakapan dan layanan informasi yang cepat kepada pengguna. Dirancang dari tahap pengembangan hingga rilis publik dengan tampilan yang ringan dan responsif di desktop maupun perangkat mobile.",
  highlights: [
    "Pengembangan Aplikasi Web dengan antarmuka modern dan responsif.",
    "Integrasi Fitur Chatbot dengan alur percakapan interaktif.",
    "Deployment Otomatis (CI/CD) melalui GitHub dan Vercel.",
    "Konfigurasi dan integrasi domain kustom.",
  ],
  stack: ["Node.js", "JavaScript", "Tailwind CSS", "GitHub", "Vercel"],
  liveUrl: "https://axioma.my.id",
  domainLabel: "axioma.my.id",
  screenshotHint: "axioma.my.id — letakkan screenshot di frontend/public/axiova.png",
};

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
}

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    title: "Pembuatan Website & Landing Page",
    description:
      "Website profil bisnis, portofolio, atau landing page produk yang mobile-friendly dan cepat diakses.",
  },
  {
    number: "02",
    title: "Pengembangan Web App Kustom",
    description:
      "Pembuatan sistem berbasis web menggunakan Node.js, Express.js, atau PHP sesuai kebutuhan operasional bisnis.",
  },
  {
    number: "03",
    title: "Integrasi UI/UX ke Kode (Slicing)",
    description:
      "Mengubah desain dari Figma menjadi kode HTML, Tailwind CSS, dan JavaScript yang presisi dan responsif.",
  },
  {
    number: "04",
    title: "Setup Deployment & Domain",
    description:
      "Bantuan deploy website ke Vercel/hosting serta penyambungan domain kustom agar website siap online.",
  },
];

export interface WorkflowStep {
  number: string;
  title: string;
  description: string;
}

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: "01",
    title: "Diskusi & Brief",
    description:
      "Ceritakan kebutuhan website, referensi tampilan, dan target waktu.",
  },
  {
    number: "02",
    title: "Desain & Pengembangan",
    description:
      "Perancangan antarmuka di Figma lalu proses coding frontend & backend.",
  },
  {
    number: "03",
    title: "Review & Revisi",
    description:
      "Cek hasil melalui link preview sementara dan sesuaikan jika ada revisi.",
  },
  {
    number: "04",
    title: "Launch",
    description:
      "Website siap online dengan domain kamu dan serah terima akses penuh.",
  },
];
