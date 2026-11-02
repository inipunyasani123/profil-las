# Sumber gambar

Semua foto berlisensi CC0 1.0 atau domain publik, diambil dari Wikimedia Commons dan WordPress Photo Directory. Setiap foto hanya memperlihatkan
besi, pelat, bangunan, atau alat, tanpa orang yang dikenali dan tanpa merek yang terbaca (foto yang memperlihatkan merek pada gagang kuas atau
singkatan kampus pada papan tidak dipakai). Berkas diubah ke WebP, diperkecil, dan nadanya diseragamkan sedikit (saturasi dikurangi sekitar 6%).
Varian untuk next/image dibuat oleh `scripts/static-images.mjs` ke `public/_img/`.

| Berkas | Judul / keterangan asli | Pembuat | Sumber | Lisensi | Pengolahan |
| --- | --- | --- | --- | --- | --- |
| `balok-oranye.webp` | I-beam raw material at WP Welding 5.jpg | W.carter | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:I-beam_raw_material_at_WP_Welding_5.jpg) | CC0 1.0 | diperkecil ke 1600 px |
| `pagar-tombak.webp` | Metal fence pattern.jpg | Maximden | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Metal_fence_pattern.jpg) | CC0 1.0 | diperkecil ke 1600 px |
| `tangga-putih.webp` | A white metal staircase leading up the side of a gray and white industrial building | Nahuai Badiola | [WordPress Photo Directory](https://wordpress.org/photos/photo/3636ad4acd/) | CC0 1.0 | diperkecil ke 1600 px |
| `teralis-silang.webp` | Barred windows in Vladivostok 03.jpg | Karamanskaya | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Barred_windows_in_Vladivostok_03.jpg) | CC0 1.0 | diperkecil ke 1000 px |
| `teralis-hias.webp` | Ornate wrought iron gates with intricate designs, silhouetting against a softly lit background, closing the access to an Andalusian patio | Nilo Velez | [WordPress Photo Directory](https://wordpress.org/photos/photo/869679fa89/) | CC0 1.0 | diperkecil ke 1500 px |
| `rangka-jembatan.webp` | Close-up view of a steel bridge structure showing intersecting beams, rivets, and metal joints against a light blue sky. The geometric frame | genepine | [WordPress Photo Directory](https://wordpress.org/photos/photo/53268f989d/) | CC0 1.0 | diperkecil ke 1600 px |
| `atap-kaca.webp` | Modern glass-and-metal roof structure with a circular light fixture under a blue sky | Yam B Chhetri | [WordPress Photo Directory](https://wordpress.org/photos/photo/2786abe2a3/) | CC0 1.0 | diperkecil ke 1200 px |
| `meteran.webp` | Twenty meter tape measure 3.jpg | W.carter | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Twenty_meter_tape_measure_3.jpg) | CC0 1.0 | diperkecil ke 1600 px |
| `plat-dasar.webp` | Scaffold Base Plate.jpg | paisan1leo | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Scaffold_Base_Plate.jpg) | CC0 1.0 | diperkecil ke 1500 px |
| `pipa-tumpuk.webp` | Steel pipes and scaffolding piled on the roadside.jpg | Fumikas Sagisavas | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Steel_pipes_and_scaffolding_piled_on_the_roadside.jpg) | CC0 1.0 | bagian atas (rambu) dipotong, diperkecil ke 1500 px |
| `tiang-cat-mengelupas.webp` | Light post blue green paint rust texture.jpg | Kurt Kaiser | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Light_post_blue_green_paint_rust_texture.jpg) | CC0 1.0 | diperkecil ke 1000 px |
| `pintu-karat.webp` | A weathered blue wall with peeling paint surrounds a rusty metal door | appealdahal | [WordPress Photo Directory](https://wordpress.org/photos/photo/53469945f6/) | CC0 1.0 | diperkecil ke 1500 px |

## Ilustrasi buatan sendiri

Tidak ada gambar orang sungguhan di situs ini. Semua tokoh dan gambar garis digambar sendiri dengan SVG (kode, bukan berkas gambar), jadi tidak punya sumber luar.

| Gambar | Berkas | Keterangan |
| --- | --- | --- |
| Gambar kerja kanopi (proyeksi miring) dan tiga ikon model | `components/GambarKanopi.js` | Dipakai di beranda, proyek contoh, dan halaman Rancang Kanopi; garis, ukuran, warna cat, dan atap dihitung dari pilihan pengunjung. |
| Gambar proyek contoh: pagar geser, tangga, teralis jendela, rangka tandon air | `components/Gambar.js` | Garis putih untuk rangka, oranye untuk ukuran dan bagian yang bergerak. |
| Penampang atap polikarbonat dan uPVC | `components/Gambar.js` (`PenampangAtap`) | Untuk tulisan "Atap polikarbonat atau uPVC untuk kanopi rumah". Tidak berskala. |
| Tiga tokoh: tukang las, juru ukur, tukang cat | `components/Tokoh.js` | Gaya piktogram, kepala polos tanpa wajah (helm, topi, dan masker menutupinya). |
| Motif percikan las | `components/Percikan.js` | Dekoratif. |
| Tanda merek dan ikon situs | `components/Logo.js`, `app/icon.svg` | Pelat oranye dengan dua sudut dipotong dan percikan di tengahnya. |
| Peta ilustrasi | `components/PetaContoh.js` | Jalan dan sungai rekaan, bukan peta sungguhan. |
| Tekstur pelat bordes dan jejak las | `app/globals.css` (`.bordes`, `.jejak`) | Pola SVG sebagai latar CSS. |
| Gambar tautan media sosial | `public/og.jpg` | Komposisi sendiri (HTML dan SVG dipotret 1200 × 630), memuat nama usaha dan gambar kerja kanopi. |
