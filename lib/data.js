// Seluruh isi usaha rekaan "Gurat Baja": satu-satunya sumber nama, alamat contoh, jam, layanan, bahan, dan proses.
// Tidak ada nomor telepon, email, tahun berdiri, jumlah proyek, atau klaim legal di sini.

export const site = {
  nama: 'Gurat Baja',
  url: 'https://profil-las.pintuweb.id',
  judul: 'Gurat Baja | Bengkel Las Kanopi, Pagar, Tangga, Kediri',
  deskripsi:
    'Bengkel las di Kediri untuk kanopi, pagar, tangga, teralis jendela, dan rangka besi. Diukur di tempat, digambar dulu, baru dilas.',
  tagline: 'Diukur di tempat, digambar dulu, baru dilas.',
  kota: 'Kediri',
  provinsi: 'Jawa Timur',
  jalan: 'Jl. Percikan No. 5 (alamat contoh)',
  jam: { hari: 'Senin sampai Sabtu', buka: '08.00', tutup: '17.00', zona: 'WIB' },
  wilayah: 'Kota Kediri dan sekitarnya',
  diperbarui: '2026-11-02',
};

export const menu = [
  { href: '/', nama: 'Beranda' },
  { href: '/profil', nama: 'Profil' },
  { href: '/layanan', nama: 'Layanan' },
  { href: '/kabar', nama: 'Kabar' },
  { href: '/kontak', nama: 'Kontak' },
  { href: '/rancang-kanopi', nama: 'Rancang Kanopi', khusus: true },
];

// Lima jenis pekerjaan. `foto` mengacu ke berkas di public/images (tanpa orang).
export const layanan = [
  {
    slug: 'kanopi',
    no: '01',
    nama: 'Kanopi',
    ringkas: 'Atap untuk carport, teras, dan jemuran. Datar, lengkung, atau miring.',
    isi: [
      'Kanopi menahan panas dan hujan di depan rumah, di samping dapur, atau di atas tempat parkir. Rangkanya dari besi hollow atau baja ringan, atapnya kamu pilih sendiri.',
      'Sebelum mengerjakan, kami ukur lokasinya dan lihat ke mana air hujan akan mengalir. Dari situ baru bentuk dan jumlah tiang ditentukan.',
    ],
    pilihan: [
      'Model datar, lengkung, atau miring',
      'Rangka besi hollow atau baja ringan',
      'Atap polikarbonat, uPVC, atau spandek',
      'Menempel di dinding atau berdiri dengan tiang sendiri',
    ],
    tentukan: ['Lebar dan panjang yang ingin ditutup', 'Tinggi tiang, sesuai kendaraan yang akan masuk', 'Ke arah mana air hujan sebaiknya mengalir', 'Warna cat'],
    foto: { src: 'kanopi-selasar', alt: 'Atap tembus cahaya dengan rangka besi gelap dilihat dari bawah, di atas selasar berpagar dan bertanaman', posisi: '50% 12%' },
  },
  {
    slug: 'pagar',
    no: '02',
    nama: 'Pagar',
    ringkas: 'Pagar rumah, pintu pagar, dan pagar geser dari besi hollow atau pipa.',
    isi: [
      'Pagar menandai batas rumah dan menjaga halaman. Kami membuat pagar tetap, pintu dorong, pagar geser, dan pagar lipat, dengan batang tegak, hiasan tombak, atau pelat.',
      'Jarak antar batang bisa kami sesuaikan, misalnya lebih rapat bila ada anak kecil atau hewan peliharaan di rumah.',
    ],
    pilihan: ['Pagar tetap, pintu dorong, geser, atau lipat', 'Batang tegak, hiasan tombak, atau pelat', 'Pintu kecil di sisi pagar geser', 'Railing balkon dan pagar teras'],
    tentukan: ['Lebar bukaan untuk mobil atau motor', 'Arah pintu membuka', 'Jarak antar batang', 'Warna cat'],
    foto: { src: 'pagar-tombak', alt: 'Pagar besi berujung tombak di depan langit biru', posisi: '50% 40%' },
  },
  {
    slug: 'tangga',
    no: '03',
    nama: 'Tangga',
    ringkas: 'Tangga lurus, siku, atau putar ke lantai 2 dan atap.',
    isi: [
      'Tangga besi cocok untuk lantai atas yang ditambah belakangan, tangga ke atap, atau tangga luar rumah. Anak tangganya dari plat bordes yang permukaannya timbul supaya tidak licin.',
      'Kami hitung tinggi dan lebar pijakan dari tinggi lantai di lokasimu, lalu menggambarnya dulu supaya kamu bisa membayangkan naik turunnya.',
    ],
    pilihan: ['Tangga lurus, siku, atau putar', 'Anak tangga plat bordes', 'Pegangan dari pipa', 'Bordes (lantai istirahat) bila tangganya panjang'],
    tentukan: ['Tinggi dari lantai bawah ke lantai atas', 'Lahan yang tersedia untuk tangga', 'Tangga di dalam atau di luar rumah', 'Warna cat'],
    foto: { src: 'tangga-putih', alt: 'Tangga luar dari besi dicat putih menempel di dinding abu-abu', posisi: '50% 50%' },
  },
  {
    slug: 'teralis',
    no: '04',
    nama: 'Teralis jendela',
    ringkas: 'Teralis polos atau bermotif, dengan satu daun yang bisa dibuka.',
    isi: [
      'Teralis menahan orang luar masuk lewat jendela. Kami membuatnya per jendela, mengikuti ukuran lubang yang sudah diukur, dari batang tegak sampai motif silang atau hias.',
      'Untuk kamar tidur dan ruang utama, kami sarankan satu daun yang bisa dibuka dari dalam supaya ada jalan keluar saat darurat.',
    ],
    pilihan: ['Batang tegak polos', 'Motif silang atau miring', 'Motif hias dari besi tempa', 'Satu daun buka dengan gerendel dari dalam'],
    tentukan: ['Lebar dan tinggi lubang jendela', 'Jendela membuka ke luar atau ke dalam', 'Motif dan jarak antar batang', 'Warna cat'],
    foto: { src: 'teralis-silang', alt: 'Jendela dengan teralis besi bermotif silang dan pot bunga di bawahnya', posisi: '50% 30%' },
  },
  {
    slug: 'rangka',
    no: '05',
    nama: 'Rangka besi',
    ringkas: 'Rangka tandon air, penyangga AC, papan nama, dan atap tambahan.',
    isi: [
      'Rangka besi dipakai untuk menopang benda yang berat atau tinggi: tandon air, unit AC luar, papan nama, rak, atau atap tambahan di belakang rumah.',
      'Karena menahan beban, kami minta kamu menyebut isi dan beratnya sejak awal. Ukuran besi dan jumlah penyangga kami tentukan setelah melihat lokasinya.',
    ],
    pilihan: ['Rangka tandon air', 'Penyangga AC luar', 'Rangka papan nama dan rak', 'Rangka atap baja ringan'],
    tentukan: ['Benda yang akan ditopang dan perkiraan beratnya', 'Tinggi dan lebar yang dibutuhkan', 'Lantai atau tanah yang dipakai untuk berdiri', 'Warna cat'],
    foto: { src: 'rangka-jembatan', alt: 'Rangka baja dengan sambungan paku keling dilihat dari bawah', posisi: '50% 50%' },
  },
];

export const bahan = [
  { nama: 'Besi hollow', untuk: 'Rangka kanopi, pagar, teralis', catatan: 'Berongga sehingga lebih ringan. Ujungnya perlu ditutup supaya air tidak masuk.' },
  { nama: 'Pipa besi', untuk: 'Railing, tiang pagar, pegangan tangga', catatan: 'Bulat dan enak digenggam. Bisa ditekuk menjadi lengkungan.' },
  { nama: 'Besi pejal dan plat strip', untuk: 'Batang teralis, hiasan pagar', catatan: 'Lebih berat dan kuat. Dipakai bila batangnya perlu sangat kokoh.' },
  { nama: 'Plat bordes', untuk: 'Anak tangga, lantai bordes', catatan: 'Permukaannya bermotif timbul supaya tidak licin.' },
  { nama: 'Baja ringan', untuk: 'Rangka atap kanopi yang lebar', catatan: 'Disambung dengan sekrup, bukan dilas. Ringan dan berlapis pelindung karat.' },
  { nama: 'Atap polikarbonat', untuk: 'Kanopi yang ingin terang', catatan: 'Tembus cahaya, ringan, dan bisa dilengkungkan.' },
  { nama: 'Atap uPVC', untuk: 'Kanopi yang ingin lebih sepi', catatan: 'Tidak tembus cahaya. Umumnya lebih sepi saat hujan daripada lembaran logam.' },
  { nama: 'Atap spandek', untuk: 'Kanopi hemat', catatan: 'Lembaran baja berlapis. Kuat, tetapi berisik saat hujan deras.' },
  { nama: 'Cat', untuk: 'Semua rangka besi', catatan: 'Cat dasar anti karat dulu, lalu cat akhir dua lapis tipis.' },
];

// Proyek contoh (rekaan) beserta gambar garisnya (components/GambarProyek.js).
export const proyek = [
  {
    id: 'kanopi',
    judul: 'Kanopi carport lengkung',
    ukuran: '3 × 5 m',
    ciri: 'Rangka hollow, atap polikarbonat',
    isi: 'Enam tiang. Rangka lengkungnya ditekuk di bengkel, lalu dirakit di lokasi.',
    lama: '4 hari kerja',
  },
  {
    id: 'pagar',
    judul: 'Pagar geser dengan pintu kecil',
    ukuran: 'Bukaan 4 m',
    ciri: 'Rangka hollow, batang tegak tiap 15 cm',
    isi: 'Pintu kecil di sisi kiri supaya orang atau motor tidak perlu membuka seluruh pagar.',
    lama: '5 hari kerja',
  },
  {
    id: 'tangga',
    judul: 'Tangga lurus ke lantai 2',
    ukuran: 'Tinggi 3 m',
    ciri: 'Plat bordes, pegangan pipa',
    isi: 'Empat belas anak tangga dengan pegangan di satu sisi.',
    lama: '3 hari kerja',
  },
  {
    id: 'teralis',
    judul: 'Teralis jendela satu daun buka',
    ukuran: '120 × 100 cm',
    ciri: 'Besi pejal, motif silang',
    isi: 'Daun di sisi kanan bisa dibuka dari dalam sebagai jalan keluar darurat.',
    lama: '2 hari kerja',
  },
  {
    id: 'rangka',
    judul: 'Rangka tandon air',
    ukuran: 'Tinggi 2 m',
    ciri: 'Empat kaki, palang silang, plat dasar',
    isi: 'Dudukan tandon rumah tangga dengan plat dasar di tiap kaki.',
    lama: '3 hari kerja',
  },
];

export const proses = [
  { tahap: 'Ukur', isi: 'Kami datang ke lokasi, mengukur, dan memotret tempatnya.', lama: '1 hari' },
  { tahap: 'Gambar', isi: 'Kamu menerima gambar dan daftar bahan. Boleh minta diubah.', lama: '1 sampai 2 hari' },
  { tahap: 'Hitung', isi: 'Bahan, ongkos kerja, dan pemasangan ditulis terpisah.', lama: 'Bersama gambar' },
  { tahap: 'Bengkel', isi: 'Besi dipotong, dilas, lalu dicat dasar di bengkel.', lama: '2 sampai 5 hari' },
  { tahap: 'Pasang', isi: 'Rangka dipasang di tempatmu, lalu dicat akhir dan dirapikan.', lama: '1 sampai 2 hari' },
];

export const prinsip = [
  { no: '01', judul: 'Ukur di tempat', isi: 'Kami datang sendiri dan melihat dinding, lantai, serta arah air hujan. Ukuran dari foto atau kira-kira sering meleset.' },
  { no: '02', judul: 'Gambar sebelum potong', isi: 'Kamu melihat gambar dan ukurannya dulu. Besi baru dipotong setelah kamu setuju.' },
  { no: '03', judul: 'Hitungan tertulis', isi: 'Bahan, ongkos kerja, dan pemasangan dipisah, jadi mudah dibandingkan dengan penawaran lain.' },
  { no: '04', judul: 'Cat dasar sebelum pasang', isi: 'Cat dasar anti karat dikerjakan di bengkel, termasuk di sambungan las. Cat akhir menyusul setelah rangka terpasang.' },
];

export const tim = [
  { id: 'las', peran: 'Tukang las', isi: 'Memotong, menyambung, dan merapikan sambungan las di bengkel.' },
  { id: 'ukur', peran: 'Juru ukur dan gambar', isi: 'Datang ke lokasi, mengukur, lalu menggambar.' },
  { id: 'cat', peran: 'Tukang cat dan pasang', isi: 'Mengecat dan memasang rangka di tempatmu.' },
];

export const peralatan = ['Mesin las listrik', 'Gerinda', 'Mesin bor', 'Alat tekuk pipa', 'Alat ukur laser dan meteran'];

export const jenisPekerjaan = ['Kanopi', 'Pagar', 'Tangga', 'Teralis jendela', 'Rangka besi', 'Lainnya'];

// Tautan WhatsApp tanpa nomor: pengunjung memilih sendiri kontak di aplikasinya.
export const linkWa = (pesan) => `https://wa.me/?text=${encodeURIComponent(pesan)}`;

export const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
export function tanggalId(iso) {
  const [t, b, h] = iso.split('-').map(Number);
  return `${h} ${BULAN[b - 1]} ${t}`;
}
