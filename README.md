# Gurat Baja: bengkel las di Kediri

Situs company profile demo untuk paket **Standar UMKM** PintuWeb (website 3 sampai 5 halaman untuk usahamu: Home, Profil, Layanan, Blog, Kontak, dengan formulir kontak, tombol WhatsApp, teks dasar, dan SEO dasar). Gurat Baja adalah bengkel las fiktif di Kediri yang membuat kanopi, pagar, tangga, teralis jendela, dan rangka besi. Ciri khasnya: setiap pekerjaan diukur di tempat dan digambar dulu sebelum besi dipotong.

**Demo live:** https://profil-las.pintuweb.id

![Tangkapan layar Gurat Baja](public/og.jpg)

> Gurat Baja adalah usaha fiktif. Nama, alamat (ditandai "alamat contoh"), jam kerja, layanan, proyek, lama pengerjaan, tulisan, dan semua angka biaya di halaman Rancang Kanopi rekaan semata. Tidak ada nomor telepon, email, testimoni, atau klaim sertifikasi. Tombol WhatsApp memakai `wa.me` tanpa nomor, dan tidak ada data yang dikirim ke server: formulir hanya menyusun teks pesan di browser pengunjung.

## Yang diperlihatkan

Lima halaman isi paket:

- **Beranda** (`/`): lembar utama berbentuk bento (judul besar, gambar kerja kanopi yang digoreskan saat muncul, foto meteran, jam kerja), mosaik lima jenis pekerjaan, ajakan merancang kanopi, tabel tahap kerja, tiga tulisan terbaru, dan ajakan WhatsApp.
- **Profil** (`/profil`): cerita nama "gurat", empat kebiasaan kerja, tiga tokoh bengkel (ilustrasi tanpa wajah), peralatan, alamat contoh, dan wilayah kerja.
- **Layanan** (`/layanan`): kanopi, pagar, tangga, teralis jendela, dan rangka besi (pilihan dan hal yang perlu ditentukan), sembilan bahan umum tanpa merek, dan lima proyek contoh dengan gambar kerja garis buatan sendiri.
- **Kabar** (`/kabar`, `/kabar/<slug>`): tiga tulisan contoh ("Merawat cat kanopi agar tidak berkarat", "Atap polikarbonat atau uPVC untuk kanopi rumah", "Teralis jendela yang aman dan bisa dibuka") dengan JSON-LD `BlogPosting`.
- **Kontak** (`/kontak`): formulir yang menyusun pesan WhatsApp dengan pratinjau, alamat contoh, jam kerja, dan peta ilustrasi.

Satu halaman tambahan:

- **Rancang Kanopi** (`/rancang-kanopi`): pilih model (datar, lengkung, miring), lebar dan panjang (1,5 sampai 6 m dan 2 sampai 12 m), enam warna cat, dan tiga jenis atap (uPVC dinonaktifkan untuk model lengkung karena bahannya kaku). Gambar kerja dalam proyeksi miring berubah langsung (tiang bertambah tiap sekitar 3 m panjang), lalu keluar ringkasan spesifikasi, rincian perkiraan biaya contoh, dan tombol "Minta survei ukur lewat WhatsApp" yang membawa pilihan pengunjung. Pratinjau gambar menempel di atas saat kontrol digulir (hanya bila layar cukup tinggi, jadi HP lanskap tidak tertutup) dan tinggi gambarnya menyesuaikan layar supaya angka biaya dan tombol tetap terlihat di laptop pendek. Semua angka diberi label permanen "Contoh perhitungan, bukan penawaran harga" dan "Contoh harga, bukan harga pasar". Tautan `?model=datar|lengkung|miring` membuka alat dengan model terpilih.

Selain itu: halaman 404 bergaya ("Sambungan terlepas"), `robots.txt`, `sitemap.xml`, ikon, dan gambar Open Graph.

## Identitas visual

- **Huruf:** Staatliches (judul dan angka), Barlow (teks), IBM Plex Mono (label dan ukuran). Semua lewat `next/font`, variabel dipasang di `<html>`.
- **Warna:** arang (hitam bengkel) yang dominan dengan oranye api untuk penekanan; kertas gambar krem hanya untuk kanvas alat rancang supaya semua warna cat terlihat. Rasio kontras diperiksa sampai AA.
- **Motif:** pelat baja bordes (pola SVG), jejak las (busur bertumpuk sebagai pemisah), percikan las, penggaris, dan angka besar berkontur sebagai penanda bagian. Bidang bento berupa pelat dengan dua sudut dipotong 45 derajat, bukan kartu bundar.
- **Tata letak:** bento yang disusun seperti lembar gambar kerja, bukan urutan hero, tiga kartu, lalu statistik. Mobile dulu (390 px), lalu desktop (1280 px).
- **Aksesibilitas:** tautan "Langsung ke isi", fokus terlihat, area sentuh minimal 24 px, `prefers-reduced-motion` dihormati (gambar tidak lagi digoreskan, percikan diam), kontrol alat rancang berupa radio dan input asli.

## Model data

- `lib/data.js`: `site` (nama, alamat contoh, jam), `menu`, `layanan`, `bahan`, `proyek`, `proses`, `prinsip`, `tim`, `linkWa`.
- `lib/kabar.js`: tiga tulisan sebagai blok sederhana (`p`, `h2`, `ul`, `ol`, `foto`, `tabel`, `gambar`).
- `lib/kanopi.js`: model, warna, atap, batas ukuran, tarif contoh, dan fungsi `hitung`, `ringkasan`, `pesanSurvei`.
- `lib/seo.js`: metadata per halaman dan JSON-LD (`HomeAndConstructionBusiness` tanpa telepon dan tanpa rating, `BreadcrumbList`, `BlogPosting`).

## Teknologi

- Next.js 15.5 (App Router) dan React 19, JavaScript
- Tailwind CSS v4 (`@theme static` di `app/globals.css`; gaya khusus berada di `@layer` supaya utilitas tetap bisa menimpanya)
- Gambar statis tanpa Image Optimization: varian WebP di `public/_img/` lewat `image-loader.js`. Setelah mengganti foto di `public/images`: `node scripts/static-images.mjs . --dirs public/images`

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Build produksi: `npm run build` lalu `npm start`. Pemeriksaan kode: `npm run lint`.

## Kredit foto

Foto berlisensi CC0 1.0 atau domain publik; daftar lengkap dan daftar ilustrasi buatan sendiri ada di [`public/images/SUMBER.md`](public/images/SUMBER.md).

---

Dibuat oleh [PintuWeb](https://www.pintuweb.id), jasa pembuatan website.
