export const SITE_CONFIG = {
  brand: "nizam.",
  fullName: "Muhammad Nizam Putra Rasya",
  role: "Web Developer",
  status: "tersedia untuk freelance • malang, id",
  whatsappUrl:
    "https://wa.me/6281930635613?text=Halo%20Nizam%2C%20saya%20tertarik%20untuk%20berdiskusi%20mengenai%20pembuatan%20website.",
  email: "mailto:nizamputrarasya007@gmail.com",
  emailLabel: "nizamputrarasya007@gmail.com",
  githubUrl: "https://github.com/Putranizam",
  instagramUrl: "https://www.instagram.com/nizmmptra_",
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
    category: "Frontend",
    items: ["HTML", "JavaScript", "Tailwind CSS", "Next.js"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "PHP"],
  },
  {
    category: "Lainnya",
    items: ["Python", "Dart", "Java"],
  },
  {
    category: "Tools",
    items: ["GitHub", "Vercel", "Cloud Firestore", "Figma", "Canva"],
  },
];

export const FEATURED_PROJECT = {
  name: "Axiova",
  status: "LIVE",
  category: "Web Application & Chatbot",
  description:
    "Aplikasi web interaktif yang dilengkapi fitur chatbot untuk memberikan pengalaman percakapan dan layanan informasi yang cepat kepada pengguna. Dirancang dari tahap pengembangan hingga rilis publik dengan tampilan yang ringan dan responsif di desktop maupun perangkat mobile.",
  stack: ["Node.js", "JavaScript", "Tailwind CSS", "GitHub", "Vercel"],
  liveUrl: "https://axioma.my.id",
  domainLabel: "axiova.my.id",
  imageSrc: "/axiova.png",
  imageWidth: 1918,
  imageHeight: 969,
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
