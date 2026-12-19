import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono } from "next/font/google";
import IntroLoader from "@/components/IntroLoader";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nizam — Web Developer",
  description:
    "Portofolio Muhammad Nizam Putra Rasya — Web Developer asal Malang. Tersedia untuk proyek freelance pembuatan website dan aplikasi web.",
  openGraph: {
    title: "Nizam — Web Developer",
    description:
      "Portofolio Muhammad Nizam Putra Rasya — Web Developer asal Malang. Tersedia untuk proyek freelance pembuatan website dan aplikasi web.",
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
      className={`${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-background text-foreground font-sans overflow-x-clip">
        <IntroLoader />
        {children}
      </body>
    </html>
  );
}
