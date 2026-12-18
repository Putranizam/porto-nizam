import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "nizam. — Muhammad Nizam Putra Rasya | Full-Stack Web Developer",
  description:
    "Portofolio freelance Muhammad Nizam Putra Rasya, Full-Stack Web Developer asal Malang. Membantu bisnis, UMKM, dan kreator membangun website yang cepat, responsif, dan siap pakai.",
  keywords: [
    "Muhammad Nizam Putra Rasya",
    "Full-Stack Web Developer",
    "Freelance Web Developer Malang",
    "Jasa Pembuatan Website",
    "Next.js",
    "Tailwind CSS",
  ],
  openGraph: {
    title: "nizam. — Full-Stack Web Developer",
    description:
      "Membantu bisnis, UMKM, dan kreator membangun website yang cepat, responsif, dan siap pakai.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-background text-foreground font-sans overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
