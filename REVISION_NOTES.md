# Revisi portofolio RMD

Implementasi mengikuti spesifikasi 7 Oktober 2026 di atas Next.js / React / TypeScript / Tailwind yang sudah ada. Tidak ada deployment yang dijalankan. Referensi preview tidak dapat diakses; visual dibuat dari spesifikasi, lalu diperiksa melalui screenshot browser lokal.

## Konten dan rute

`src/lib/portfolio-data.ts` tidak diubah. Kelima proyek (DARSI Nurse, SapaDARSI & SapaBidan, Abadi Jaya Film, Calmify, Kaki Lima), case study, carousel mobile, pengalaman, pendidikan, organisasi, patent, social links, dan `public/cv.pdf` tetap tersedia. Tiga proyek pertama mendapat ilustrasi tambahan di Selected Works; daftar lengkap tetap berada di `#projects`. Tidak ada filter atau modal dalam repository awal; rute detail asli dipertahankan.

## Modul utama

- `src/components/layout/Navbar.tsx`: kapsul kaca fixed, kontras berdasarkan posisi nyata kapsul, anchor native, menu mobile dan Escape.
- `src/components/motion/ScrollStage.tsx`: wrapper hero, Selected Works dan enam chapter toolkit; satu progress untuk teks dan scene; fallback responsif.
- `src/components/motion/Scene.tsx`: lifecycle Three.js, kamera, scroll smoothing, pause idle, observer, context-loss fallback, disposal.
- `src/components/motion/assets.ts`: geometri avatar, workspace per bagian, teko/stream/level kopi, tiga proyek, dan enam aset toolkit yang dipakai kembali di contact.
- `src/components/motion/ContactCorners.tsx`: satu renderer untuk empat sudut, hover exclusion dan reset.
- `src/components/motion/HeadingMotion.tsx`: gelombang huruf, syntax trail terbatas, reading progress.
- `src/app/globals.css` dan `src/app/icon.svg`: styling, breakpoint, reduced motion, serta branding rmd.

## Menjalankan

```powershell
npm.cmd install
npm.cmd run dev
```

Build produksi harus berjalan tanpa server dev yang menulis folder `.next` bersamaan:

```powershell
npm.cmd run build
npm.cmd start
```

## Parameter tuning

Edit `src/components/motion/timeline.ts`:

| Parameter | Default | Fungsi |
| --- | --- | --- |
| heroScreens | 4 | Tinggi hero dalam viewport, terpisah dari Works |
| workScreens | 12 | Tinggi Selected Works; jarak aktif 11 viewport |
| toolkitScreens | 7 | Tinggi toolkit; jarak aktif 6 viewport |
| smoothingMs | 160 | Penghalusan delta-time |
| stagger | 0.5 | Sebaran awal jatuh komponen |
| dropDuration | 0.46 | Durasi relatif jatuh tiap komponen |
| dropHeight | 7 | Tinggi awal komponen dalam unit scene |
| tilt | 0.18 | Kemiringan jatuh dalam radian |
| rotation | 70 derajat | Rentang rotasi proyek |
| pixelRatio | 1.5 | Batas resolusi renderer |

`workPose` mengatur pembagian aksi/transisi 55/45 dan pembongkaran/perakitan 48/52. Fase hero/coffee berada dalam `heroAsset`, kamera dalam `Scene`. Pause menghentikan idle/riak; perubahan posisi scroll tetap menyinkronkan scene supaya navigasi tetap langsung. Scene panjang hanya aktif untuk fine pointer, lebar >900, tinggi >=650, dan tanpa reduced motion.

## Validasi

- `npm.cmd run build`: berhasil, 10 halaman statis termasuk lima rute proyek.
- `npx.cmd tsc --noEmit`: berhasil.
- `node tests/timeline.cjs`: batas progress dan 60 komponen bolak-balik 20 siklus tanpa drift.
- `node tests/acceptance.cjs`: 1440×900, 1130×672, 1024×768, 390×844, 360×800; anchor contact langsung, kontras header, tanpa overflow horizontal, mobile menu, reload hash, enam chapter, pause, context loss, reduced motion, lima detail proyek, dan respons CV 200.
- `node tests/interactions.cjs`: empat sudut contact, menyembunyikan dekorasi saat hover heading, scroll maju/mundur dan wheel, anchor, history, fallback tanpa JavaScript.
- `node tests/browser.cjs`: screenshot hero, coffee pour, tiga proyek, toolkit, contact dan mobile; tidak ditemukan error JavaScript halaman.

Tes browser mengharapkan server lokal di `http://127.0.0.1:3000`. Gunakan browser Playwright yang terpasang (`npx.cmd playwright install chromium` bila diperlukan), atau set environment `BROWSER_PATH` ke executable Chromium. Screenshot tersimpan di `artifacts/browser/` dan diabaikan Git.

Batas pengujian: Chromium desktop headless dengan emulasi viewport; belum diuji pada Safari/Firefox, perangkat sentuh fisik, GPU mobile, atau trackpad fisik. Tidak ada benchmark FPS formal atau klaim performa lintas perangkat. URL eksternal dipertahankan, bukan divalidasi dengan mengirim pesan atau menjalankan aksi pihak ketiga. Metadata SEO asli dipertahankan, termasuk placeholder yang sudah ada.

## Pembaruan transisi laptop → Selected Works

Hero dan tiga Selected Works kini berada dalam satu sticky stage dan satu renderer. `journeyPose` membagi jarak aktif menjadi 3 viewport untuk hero dan 11 viewport untuk Works, tanpa menambah durasi hero. Kamera memusatkan workspace, menghadap layar pada progress hero 0,72–0,84, lalu bergerak masuk pada 0,84–1. Warna layar memakai material tanpa lighting agar identik dengan latar Works. Marker `#selected-works` mempertahankan navigasi langsung. `tests/portal.cjs` memeriksa stage yang tetap pinned, canvas yang sama, scroll balik, kontras header, dan anchor pada dua ukuran desktop.
