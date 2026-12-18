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
  imageHeight: 972,
};

export const CONCEPT_PROJECT = {
  name: "Batik Celaket App",
  badge: "UI/UX & Prototype · Concept",
  description:
    "Konsep aplikasi web e-commerce untuk katalog batik khas Malang — dilengkapi filter kategori motif (Sekar Jagad, Parang, Kawung, Truntum, Tulis), halaman detail produk, dan konsep fitur Kamera AI.",
  stack: ["Figma", "Next.js", "Tailwind CSS", "UI Design"],
  images: [
    {
      src: "/batik-celaket-1.jpg",
      alt: "Preview beranda Batik Celaket App dengan banner dan kategori motif",
      width: 393,
      height: 856,
    },
    {
      src: "/batik-celaket-2.jpg",
      alt: "Preview katalog produk Batik Celaket App menampilkan Kemeja Kawung Gula Aren",
      width: 395,
      height: 857,
    },
  ],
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
    description: "Membahas kebutuhan, fitur, dan target website kamu.",
  },
  {
    number: "02",
    title: "Desain & Pengembangan",
    description: "Proses pembuatan tampilan dan fungsionalitas web.",
  },
  {
    number: "03",
    title: "Review & Revisi",
    description: "Pengecekan bersama dan penyesuaian hingga sesuai.",
  },
  {
    number: "04",
    title: "Launch",
    description: "Deployment, setup domain, dan serah terima proyek.",
  },
];
