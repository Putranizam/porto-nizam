# Portofolio — Muhammad Nizam Putra Rasya

Website portofolio freelance satu halaman (single-page) dengan gaya **Clean Developer / Editorial Minimalist**, dibangun menggunakan Next.js (App Router), Tailwind CSS, dan Lucide React.

## Menjalankan Secara Lokal

```bash
cd frontend
npm install
npm run dev
```

Buka `http://localhost:3000` di browser.

## Kustomisasi Cepat

- **Kontak & Tautan Sosial**: ubah `SITE_CONFIG` di `lib/data.ts` (`whatsappUrl`, `email`, `githubUrl`, `instagramUrl`).
- **Screenshot Proyek Axiova**: simpan gambar screenshot di `public/axiova.png`, lalu ganti blok placeholder wireframe di `components/ProjectSection.tsx` dengan `<img src="/axiova.png" alt="Preview Axiova" className="h-full w-full object-cover object-top" />`.

## Deploy ke Vercel

1. Push repositori ini ke GitHub.
2. Import project di Vercel.
3. Set **Root Directory** ke `frontend`.
4. Klik **Deploy**.
