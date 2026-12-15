# Brief Website Landing Page --- Dunia Kretif

> Dokumen spesifikasi dan prompt implementasi untuk membangun landing
> page **Dunia Kretif** menggunakan Next.js. Website harus terasa
> seperti dunia pertanian yang hidup, modern, kreatif, dan
> menyenangkan---bukan seperti website perusahaan pertanian yang kaku.

## 1. Ringkasan proyek

Buat landing page responsif untuk brand/channel sosial media **Dunia
Kretif**. Konten utamanya adalah video pendek bertema pertanian,
kehidupan petani, kebun, sawah, tanaman, tips sederhana, eksperimen, dan
cerita edukatif yang dikemas menghibur.

Referensi gambar yang diberikan memperlihatkan feed video vertikal
dengan ilustrasi penuh warna, karakter anak/petani, headline yang kuat,
dan cerita seputar hasil panen, cabai, jahe, pupuk, hama, serta
aktivitas di sawah. Gunakan gambar tersebut sebagai referensi arah
konten dan suasana visual, **bukan** untuk menyalin layout dashboard
Meta atau meniru thumbnail satu per satu.

### Tujuan website

1.  Memperkenalkan identitas Dunia Kretif.
2.  Menjelaskan bahwa channel membahas dunia pertanian dengan cara
    ringan, kreatif, dan mudah dipahami.
3.  Menampilkan video-video pilihan agar pengunjung tertarik menonton.
4.  Mengarahkan pengunjung ke akun sosial media resmi.
5.  Membangun kesan brand yang konsisten dan mudah diingat.

## 2. Teknologi

Gunakan stack berikut:

-   **Next.js** dengan App Router dan TypeScript.
-   **Tailwind CSS** untuk styling dan responsive layout.
-   **GSAP** untuk animasi, dengan plugin **ScrollTrigger** untuk
    animasi saat scroll.
-   **Lucide React** untuk ikon.
-   **next/image** untuk optimasi gambar.
-   Opsional: **Lenis** untuk smooth scrolling. Jika digunakan,
    integrasikan dengan GSAP ticker secara benar dan jangan sampai
    mengganggu scroll native di perangkat mobile.

Gunakan versi package yang kompatibel dengan versi Next.js di project.
Jangan menambahkan library animasi lain jika GSAP sudah cukup.

## 3. Arah desain dan visual

### Konsep utama: "A Fresh Little World of Farming"

Bayangkan perpaduan antara: - Suasana pedesaan yang hangat. - Kebun dan
sawah yang hijau. - Ilustrasi editorial yang playful. - Tampilan modern
seperti brand media digital. - Aksen warna cerah yang terinspirasi dari
hasil panen.

Hindari tampilan template SaaS generik, dashboard, atau website korporat
yang terlalu formal.

### Palet warna

Jadikan warna berikut sebagai titik awal dan simpan sebagai design
tokens agar mudah diubah:

  Token            Warna       Penggunaan
  ---------------- ----------- ------------------------------------
  Forest Green     `#174D35`   Warna utama, heading gelap, footer
  Leaf Green       `#4F8A45`   Tombol utama, aksen tanaman
  Fresh Lime       `#C9E66B`   Highlight, dekorasi, badge
  Warm Cream       `#F7F4E8`   Background utama
  Harvest Orange   `#F29A38`   CTA sekunder dan aksen
  Tomato Red       `#E75A43`   Aksen kecil untuk elemen konten
  Soil Brown       `#76513A`   Detail ilustrasi tanah/kayu
  Ink              `#202820`   Teks utama

Gunakan background cream sebagai dasar, hijau sebagai identitas, dan
orange/lime sebagai aksen. Jangan menggunakan semua warna secara
berlebihan dalam satu section.

### Tipografi

-   Gunakan font sans-serif yang ramah, tebal, dan mudah dibaca.
-   Rekomendasi: **Plus Jakarta Sans** untuk keseluruhan UI; gunakan
    weight 700--800 untuk heading.
-   Heading hero harus besar, tegas, dan punya line-height rapat.
-   Teks paragraf jangan terlalu panjang. Jaga kontras dan keterbacaan.

### Elemen dekoratif

Gunakan elemen visual bertema pertanian secara subtil: - Garis kontur
bukit atau sawah. - Ilustrasi daun, tunas, padi, cabai, wortel, atau
matahari. - Bentuk blob organik seperti awan dan bukit. - Tekstur
grain/paper yang sangat halus. - Label kecil seperti
`CERITA DARI KEBUN`, `BELAJAR BARENG`, atau `PANEN IDE`.

Dekorasi tidak boleh mengganggu teks, tombol, atau performa halaman.
Gunakan SVG/CSS sederhana bila memungkinkan.

## 4. Struktur halaman

Buat landing page satu halaman dengan urutan section berikut.

### A. Navbar

Navbar berada di bagian atas, bersih, dan responsif.

**Isi:** - Logo/wordmark: `Dunia Kretif`. - Navigasi: Beranda, Tentang,
Video, Topik, Kontak. - Tombol CTA: `Ikuti Kami`. - Tombol menu
hamburger untuk layar kecil.

**Perilaku:** - Navbar sticky atau fixed dengan background cream
semi-transparan setelah halaman mulai discroll. - Saat menu mobile
dibuka, tampilkan panel navigasi yang mudah ditutup. - Klik item
navigasi melakukan smooth scroll ke section terkait. - Berikan state
hover/focus yang jelas.

Logo boleh berupa wordmark dengan simbol tunas sederhana. Jangan membuat
logo rumit yang sulit dibaca pada ukuran kecil.

### B. Hero --- "Cerita Seru dari Dunia Pertanian"

Buat hero yang kuat dan langsung menjelaskan brand.

**Contoh copy utama:**

Eyebrow: `DARI SAWAH, KEBUN, HINGGA MEJA MAKAN`

Headline: `Dunia Pertanian, Dibuat Lebih Seru dan Kreatif.`

Deskripsi:
`Ikuti cerita, tips, dan kejutan dari dunia petani. Belajar tentang tanaman, kebun, dan kehidupan di sawah lewat video pendek yang ringan dan menghibur.`

CTA utama: `Tonton Video`

CTA sekunder: `Kenalan dengan Kami`

**Visual hero:** - Komposisi ilustrasi landscape pedesaan: bukit hijau,
petak sawah, tanaman, matahari, awan, dan karakter petani/pekebun. -
Bisa menggunakan ilustrasi SVG buatan sendiri atau aset gambar yang
memang tersedia. - Buat komposisi terasa hidup dengan beberapa layer:
awan, bukit, tanaman depan, dan karakter. - Tambahkan floating label
seperti `Tips Kebun`, `Cerita Petani`, dan `Fakta Tanaman`. - Jangan
menampilkan gambar hasil generate yang tidak tersedia atau memakai URL
gambar palsu. Siapkan placeholder lokal yang mudah diganti.

Hero harus tetap menarik di mobile. Pada layar kecil, susun teks dan
visual secara vertikal, jangan mengecilkan headline sampai sulit dibaca.

### C. Trust / Topic ticker

Buat strip horizontal setelah hero berisi kata-kata topik yang bergerak
perlahan atau marquee:

`CERITA PETANI • TIPS BERKEBUN • TANAMAN • SAWAH • HASIL PANEN • EDUKASI PERTANIAN`

Gerakan harus lembut, tidak terlalu cepat, dan berhenti atau dikurangi
jika pengguna mengaktifkan `prefers-reduced-motion`.

### D. Tentang Dunia Kretif

Judul: `Pertanian Punya Banyak Cerita.`

Deskripsi:
`Dunia Kretif mengajak siapa saja melihat dunia pertanian dari sisi yang lebih dekat, seru, dan mudah dipahami. Dari proses menanam sampai kejutan saat panen, selalu ada hal menarik untuk dipelajari.`

Tampilkan 3 value cards:

1.  **Belajar dengan Santai** --- Informasi pertanian dikemas dengan
    bahasa sederhana dan visual yang menyenangkan.
2.  **Cerita Dekat dengan Petani** --- Mengangkat aktivitas, tantangan,
    dan hal menarik dari kehidupan pertanian.
3.  **Kreatif dan Menghibur** --- Edukasi dipadukan dengan cerita pendek
    yang memancing rasa ingin tahu.

Gunakan ikon atau ilustrasi kecil bertema tunas, topi petani, dan
matahari.

### E. Video pilihan

Ini adalah salah satu section terpenting. Tampilkan konten dalam card
yang menarik, terinspirasi dari format video vertikal pada screenshot
referensi.

Judul: `Tonton Cerita Pilihan`

Deskripsi:
`Ada banyak kejutan di sawah dan kebun. Ini beberapa cerita yang bisa kamu mulai.`

Buat grid responsif: - Desktop: 3 kolom. - Tablet: 2 kolom. - Mobile: 1
atau 2 kolom sesuai lebar layar, tanpa membuat thumbnail terlalu
sempit. - Thumbnail memakai rasio **9:16**. - Setiap card memiliki
gambar, kategori, judul, dan tombol/link `Tonton`.

Contoh data konten (gunakan sebagai data dummy yang mudah diganti):

  Judul                                           Kategori
  ----------------------------------------------- ------------------
  Hasil Panen yang Bikin Kaget!                   Cerita Panen
  Rahasia Air Jahe di Kebun Cabai                 Tips Kebun
  Ternyata Ada Cara Kreatif Mengolah Sisa Dapur   Tips Tanaman
  Benih Kecil, Hasil Besar                        Edukasi
  Ketika Hama Datang ke Kebun                     Cerita Petani
  Dari Sawah Sampai Jadi Beras                    Proses Pertanian

**Ketentuan card:** - Gunakan gambar thumbnail lokal dari folder
`public/images/videos/`. - Data konten disimpan terpisah dari komponen,
misalnya `src/data/videos.ts`. - Sediakan field `title`, `category`,
`thumbnail`, `href`, dan opsional `platform`. - Jika URL video belum
tersedia, gunakan link placeholder yang jelas ditandai di data, bukan
URL rekaan yang seolah-olah aktif. - Hover desktop: card naik sedikit,
gambar zoom halus, dan tombol play muncul. - Di mobile, seluruh card
tetap mudah disentuh dan tidak bergantung pada hover. - Jangan autoplay
video dengan suara.

### F. Topik yang dibahas

Judul: `Jelajahi Dunia Pertanian`

Tampilkan 4 kategori visual:

1.  **Dunia Sawah** --- Aktivitas dan cerita dari area persawahan.
2.  **Kebun & Tanaman** --- Cabai, jahe, sayuran, buah, dan tanaman
    lainnya.
3.  **Tips & Trik** --- Ide sederhana untuk merawat tanaman dan kebun.
4.  **Cerita Panen** --- Proses, hasil, dan kejutan di balik panen.

Gunakan ilustrasi atau foto yang konsisten. Setiap kategori dapat
memiliki warna aksen berbeda tetapi tetap dalam palet brand.

### G. CTA sosial media

Buat section CTA yang kontras dengan background hijau tua atau ilustrasi
kebun.

Headline: `Yuk, Tumbuh Bareng Dunia Kretif!`

Deskripsi:
`Jangan sampai ketinggalan cerita dan video terbaru dari dunia pertanian.`

Tombol: - `Ikuti di Facebook` - `Ikuti di YouTube` - `Ikuti di TikTok`
(tampilkan hanya jika akun tersedia)

Gunakan URL sosial media dari satu file konfigurasi, misalnya
`src/config/socials.ts`. Jangan mengarang username atau link akun. Jika
link belum diberikan, gunakan placeholder `#` yang diberi komentar untuk
diganti sebelum production.

### H. Footer

Isi: - Wordmark Dunia Kretif. - Deskripsi singkat:
`Cerita, inspirasi, dan edukasi ringan dari dunia pertanian.` - Link
navigasi. - Link sosial media. - Copyright dengan tahun dinamis. -
Back-to-top button.

## 5. Motion & animasi GSAP

Animasi harus terasa premium, halus, dan punya tujuan. Jangan membuat
semua elemen bergerak terus-menerus.

### Animasi yang diminta

1.  **Hero entrance**
    -   Eyebrow muncul dengan fade + y movement.
    -   Headline masuk per baris atau per kata dengan stagger.
    -   Deskripsi dan CTA menyusul.
    -   Ilustrasi hero muncul dengan scale/fade yang lembut.
2.  **Parallax landscape**
    -   Layer awan, bukit, dan tanaman bergerak dengan kecepatan berbeda
        saat scroll.
    -   Batasi jarak gerak agar tidak membuat pusing.
    -   Matikan atau sederhanakan parallax di layar kecil jika
        memengaruhi performa.
3.  **Scroll reveal**
    -   Heading dan card muncul ketika masuk viewport.
    -   Gunakan `ScrollTrigger` dengan `once: true` untuk elemen yang
        tidak perlu dianimasikan ulang.
    -   Gunakan stagger kecil pada card.
4.  **Video card hover**
    -   Gambar thumbnail scale sedikit.
    -   Card naik beberapa pixel.
    -   Tombol play muncul dengan opacity/scale.
    -   Pastikan interaksi tetap tersedia melalui tap di layar sentuh.
5.  **Marquee**
    -   Ticker bergerak secara seamless.
    -   Hindari duplikasi konten yang menyebabkan screen reader membaca
        teks berulang; gunakan pendekatan aksesibilitas yang sesuai.
6.  **CTA reveal**
    -   Ilustrasi daun atau tunas masuk dengan rotasi kecil.
    -   Headline dan tombol muncul dengan stagger.

### Aturan teknis GSAP

-   Gunakan `gsap.context()` di dalam `useLayoutEffect` atau `useEffect`
    pada Client Component.
-   Selalu panggil `ctx.revert()` saat cleanup agar tidak terjadi
    duplikasi animasi saat React Strict Mode.
-   Daftarkan `ScrollTrigger` pada tempat yang sesuai.
-   Gunakan `gsap.matchMedia()` untuk breakpoint dan
    `prefers-reduced-motion`.
-   Hindari animasi properti layout seperti `width`, `height`, `top`,
    dan `left` jika bisa menggunakan `transform` dan `opacity`.
-   Jangan menginisialisasi GSAP pada Server Component.
-   Jangan membuat seluruh halaman menjadi Client Component hanya demi
    animasi. Pisahkan komponen interaktif/animasi ke Client Component
    kecil.
-   Pastikan konten tetap terlihat jika JavaScript gagal atau animasi
    tidak dijalankan.

## 6. Responsive behavior

Targetkan minimal breakpoint berikut:

-   Mobile: 320--767 px.
-   Tablet: 768--1023 px.
-   Desktop: 1024 px ke atas.

Checklist: - Tidak ada horizontal overflow. - Navbar berubah menjadi
hamburger pada mobile. - Hero menjadi satu kolom di mobile. - Heading
menggunakan ukuran fluid (`clamp()` atau utility Tailwind yang
sesuai). - Grid video menyesuaikan jumlah kolom. - Tombol memiliki area
sentuh minimal sekitar 44×44 px. - Spacing tidak terlalu padat di layar
kecil. - Ilustrasi dekoratif tidak menutupi teks. - Footer dan CTA tetap
nyaman dibaca. - Uji setidaknya pada lebar 320, 375, 768, 1024, dan 1440
px.

## 7. Struktur folder yang disarankan

``` text
src/
  app/
    layout.tsx
    page.tsx
    globals.css
  components/
    layout/
      Navbar.tsx
      Footer.tsx
      MobileMenu.tsx
    sections/
      HeroSection.tsx
      TopicTicker.tsx
      AboutSection.tsx
      FeaturedVideosSection.tsx
      TopicsSection.tsx
      SocialCTASection.tsx
    ui/
      Button.tsx
      SectionHeading.tsx
      VideoCard.tsx
    animation/
      GSAPProvider.tsx
      useScrollReveal.ts
  config/
    socials.ts
  data/
    videos.ts
public/
  images/
    logo/
    hero/
    videos/
```

Struktur boleh disesuaikan dengan project yang sudah ada. Jangan membuat
ulang konfigurasi Next.js jika project telah tersedia.

## 8. Komponen dan implementasi

-   `page.tsx` sebaiknya menjadi Server Component dan menyusun section
    halaman.
-   Gunakan Client Component hanya untuk navbar mobile, animasi GSAP,
    marquee interaktif, atau komponen yang memang membutuhkan browser
    API.
-   Buat komponen reusable untuk tombol, heading section, dan video
    card.
-   Gunakan semantic HTML: `header`, `nav`, `main`, `section`,
    `article`, dan `footer`.
-   Setiap section penting memiliki `id` untuk navigasi.
-   Gunakan `next/image` untuk gambar lokal dan tentukan ukuran/rasio
    yang tepat.
-   Buat metadata halaman: title
    `Dunia Kretif — Cerita Seru dari Dunia Pertanian` dan description
    yang relevan.
-   Tambahkan favicon/logo jika asetnya tersedia.
-   Semua link eksternal harus memiliki `target="_blank"` dan
    `rel="noopener noreferrer"` jika memang dibuka di tab baru.

## 9. Aksesibilitas dan performa

-   Pastikan warna teks dan background memiliki kontras yang baik.
-   Semua tombol dan link dapat digunakan dengan keyboard.
-   Tambahkan `aria-label` pada tombol ikon.
-   Berikan alt text deskriptif pada gambar konten.
-   Elemen dekoratif gunakan `aria-hidden="true"`.
-   Hormati `prefers-reduced-motion: reduce`.
-   Jangan memuat video berat di hero.
-   Gunakan gambar WebP/AVIF bila memungkinkan.
-   Lazy-load gambar di bawah fold.
-   Hindari layout shift dengan menentukan aspect ratio.
-   Batasi penggunaan blur, filter, dan animasi berat.
-   Jangan autoplay audio atau video.

## 10. SEO dan social sharing

Tambahkan: - Metadata title dan description. - Open Graph title,
description, dan image. - Twitter/X card metadata. - Canonical URL
setelah domain resmi tersedia. - Heading hierarchy yang benar (satu H1
utama). - Alt text untuk thumbnail. - Favicon.

Jangan mengisi domain, username, atau URL sosial media dengan data
rekaan.

## 11. Konten dan aset yang perlu disiapkan

Buat folder aset yang jelas dan gunakan placeholder lokal sementara:

  Aset                Lokasi yang disarankan      Catatan
  ------------------- --------------------------- -----------------------------
  Logo Dunia Kretif   `public/images/logo/`       SVG/PNG transparan
  Ilustrasi hero      `public/images/hero/`       Sawah, kebun, bukit, petani
  Thumbnail video     `public/images/videos/`     Format portrait 9:16
  Open Graph image    `public/images/`            Rasio 1200×630
  Favicon             `src/app/` atau `public/`   Sesuai konfigurasi Next.js

Gunakan aset milik sendiri atau aset yang memiliki izin penggunaan.
Jangan mengandalkan URL gambar random dari internet.

## 12. Kriteria selesai (acceptance criteria)

Landing page dianggap selesai jika:

-   [ ] Menggunakan Next.js App Router + TypeScript.
-   [ ] Memiliki identitas visual Dunia Kretif yang konsisten.
-   [ ] Nuansa pertanian terlihat melalui warna, ilustrasi, dan detail
    visual.
-   [ ] Memiliki navbar desktop dan mobile yang berfungsi.
-   [ ] Memiliki Hero, Tentang, Video Pilihan, Topik, CTA Sosial Media,
    dan Footer.
-   [ ] Thumbnail video menggunakan rasio portrait dan grid responsif.
-   [ ] Animasi GSAP berjalan halus dan tidak menyebabkan error saat
    berpindah halaman/unmount.
-   [ ] Ada dukungan `prefers-reduced-motion`.
-   [ ] Tidak ada horizontal overflow pada mobile.
-   [ ] Link sosial media dan video mudah diganti dari file
    konfigurasi/data.
-   [ ] Metadata SEO tersedia.
-   [ ] Tidak ada tombol palsu atau link yang seolah-olah aktif padahal
    belum dikonfigurasi.
-   [ ] Tidak ada error TypeScript, lint, atau console error yang
    diketahui.

## 13. Instruksi pengerjaan untuk AI coding agent

Implementasikan landing page ini langsung pada project Next.js yang
sedang terbuka.

Urutan pengerjaan: 1. Periksa struktur project dan versi dependency yang
sudah ada. 2. Pertahankan konfigurasi yang masih relevan; jangan
menghapus file project tanpa alasan. 3. Siapkan design tokens, font,
global styles, dan layout. 4. Buat navbar dan hero terlebih dahulu. 5.
Buat section tentang, video pilihan, topik, CTA sosial media, dan
footer. 6. Integrasikan GSAP secara modular dan aman terhadap React
Strict Mode. 7. Pastikan responsive di mobile, tablet, dan desktop. 8.
Tambahkan metadata dan accessibility. 9. Jalankan lint/type-check/build
sesuai script yang tersedia. 10. Perbaiki error yang ditemukan dan
berikan ringkasan file yang dibuat serta aset/link yang masih perlu
diganti.

**Arahan kualitas:** hasil akhir harus terasa seperti website brand
media kreatif bertema pertanian yang benar-benar dirancang, bukan
sekadar kumpulan section template. Prioritaskan visual yang kuat,
storytelling, whitespace, tipografi, ilustrasi landscape, dan motion
yang halus. Jangan mengarang akun sosial media atau mengklaim video
sudah terhubung jika URL aslinya belum diberikan.
