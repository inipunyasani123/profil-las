// Tiga tulisan contoh. Isi dibuat dari blok sederhana supaya mudah dirender dan dicek.
// Blok: p, h2, ul, ol, foto, tabel, gambar. Di teks, [label](/jalan) = tautan dan **tebal**.

export const kabar = [
  {
    slug: 'merawat-cat-kanopi-agar-tidak-berkarat',
    judul: 'Merawat cat kanopi agar tidak berkarat',
    judulMeta: 'Merawat Cat Kanopi agar Tidak Berkarat',
    deskripsi:
      'Cara memeriksa dan mengecat ulang kanopi besi sebelum karat menjalar: bagian yang berkarat lebih dulu, langkah mengecat, dan kapan perlu memanggil bengkel.',
    tanggal: '2026-10-14',
    menit: 4,
    kategori: 'Perawatan',
    sampul: { src: 'pintu-karat', alt: 'Pintu besi berkarat di dinding biru yang catnya terkelupas', posisi: '50% 55%' },
    isi: [
      { t: 'p', x: 'Besi berkarat karena kena air dan udara. Kanopi kena keduanya setiap hari, jadi cat adalah pelindung utamanya. Selama cat utuh, besi aman. Begitu cat retak atau mengelupas, karat mulai dari sana.' },
      { t: 'h2', x: 'Bagian yang berkarat lebih dulu' },
      { t: 'p', x: 'Air selalu mencari tempat untuk menggenang. Karena itu karat biasanya muncul di tempat-tempat ini:' },
      {
        t: 'ul',
        x: [
          'Sambungan las dan sudut rangka, tempat cat paling tipis.',
          'Pelat dasar tiang dan baut, tempat air hujan memercik dan menggenang.',
          'Ujung pipa atau hollow yang terbuka, karena air masuk dan karat tumbuh dari dalam.',
          'Sekitar sekrup atap, tempat cat sering tergores saat pemasangan.',
        ],
      },
      { t: 'foto', src: 'plat-dasar', alt: 'Pelat dasar tiang baja bercat putih dengan dua baut yang mulai berkarat', ket: 'Pelat dasar tiang dan baut termasuk yang paling dulu berkarat.' },
      { t: 'h2', x: 'Periksa dua kali setahun' },
      { t: 'p', x: 'Pilih akhir musim hujan dan menjelang musim hujan. Berdirilah di bawah kanopi dan lihat rangkanya dari dekat. Cari:' },
      {
        t: 'ul',
        x: ['gelembung kecil di bawah cat', 'cat yang retak halus atau mengelupas', 'noda cokelat yang meleleh dari sambungan', 'serbuk cokelat yang menempel di jari saat kamu menggosok besinya'],
      },
      { t: 'p', x: 'Kalau ada, jangan ditunda. Karat kecil mudah dibereskan sendiri. Karat yang dibiarkan satu musim hujan bisa menggerogoti besinya.' },
      { t: 'h2', x: 'Mengecat ulang bagian kecil' },
      {
        t: 'ol',
        x: [
          'Kikis cat yang lepas dan karatnya dengan sikat kawat atau amplas, sampai permukaan besi bersih dan agak kasar.',
          'Lap debu dan minyak. Tunggu sampai benar-benar kering.',
          'Oles cat dasar anti karat. Jangan lupa bagian dalam sudut dan sisi bawah.',
          'Setelah cat dasar kering sesuai petunjuk di kaleng, oles cat akhir dua lapis tipis.',
          'Tutup lubang kecil dan ujung pipa yang terbuka, lalu cat sampai rapat.',
        ],
      },
      { t: 'foto', src: 'tiang-cat-mengelupas', alt: 'Permukaan besi bercat biru kehijauan yang mengelupas dan berbintik karat', ket: 'Cat yang mulai mengelupas. Dari sini karat menyebar kalau dibiarkan.', kecil: true },
      { t: 'p', x: 'Tiga hal yang sering membuat cat cepat rusak: **mengecat di atas karat yang masih lepas**, mengecat saat besi masih basah atau terkena matahari terik, dan mengecat satu lapis tebal sebagai pengganti dua lapis tipis.' },
      { t: 'h2', x: 'Kapan perlu memanggil bengkel' },
      { t: 'p', x: 'Kalau besi sudah bolong, menipis, atau retak di sambungan, mengecat saja tidak cukup. Bagian itu perlu diganti atau dilas ulang. Kirim foto dan ukurannya lewat [halaman kontak](/kontak), nanti kami lihat dulu sebelum kamu memutuskan.' },
    ],
  },
  {
    slug: 'atap-polikarbonat-atau-upvc-untuk-kanopi-rumah',
    judul: 'Atap polikarbonat atau uPVC untuk kanopi rumah',
    judulMeta: 'Atap Polikarbonat atau uPVC untuk Kanopi Rumah',
    deskripsi:
      'Beda atap polikarbonat dan uPVC untuk kanopi: cahaya, panas, suara hujan, bentuk, dan perawatan. Ada tabel singkat untuk membantumu memilih.',
    tanggal: '2026-10-21',
    menit: 4,
    kategori: 'Bahan',
    sampul: { src: 'kanopi-lengkung', alt: 'Kanopi lengkung bertiang baja putih dengan atap tembus cahaya di atas jalan setapak pada malam hari', posisi: '78% 60%' },
    isi: [
      { t: 'p', x: 'Atap menentukan seberapa terang, panas, dan berisik kanopimu. Dua bahan yang paling sering ditanyakan adalah polikarbonat dan uPVC. Berikut perbedaan yang paling terasa sehari-hari.' },
      { t: 'gambar', id: 'penampang-atap', ket: 'Penampang dua jenis atap (gambar sederhana, tidak berskala).' },
      { t: 'h2', x: 'Polikarbonat' },
      { t: 'p', x: 'Lembaran plastik keras yang tembus cahaya. Ada yang padat dan tipis, ada yang berongga seperti sekat kardus. Yang berongga lebih tebal, lebih kuat, dan lebih meredam suara.' },
      {
        t: 'ul',
        x: [
          '**Terang.** Cahaya matahari masuk, jadi teras atau carport tidak gelap.',
          '**Ringan dan bisa dilengkungkan,** jadi cocok untuk kanopi lengkung.',
          '**Tahan benturan** lebih baik daripada kaca.',
          '**Bisa terasa hangat** di bawahnya, terutama yang bening. Warna agak gelap atau buram mengurangi silau dan panas.',
        ],
      },
      { t: 'p', x: 'Satu hal yang sering terlewat: biasanya hanya satu sisi lembaran polikarbonat yang dilapisi pelindung sinar matahari (UV), dan sisi itu harus menghadap ke atas. Kalau terbalik, lembaran lebih cepat kusam.' },
      { t: 'h2', x: 'uPVC' },
      { t: 'p', x: 'Lembaran plastik bergelombang yang berlapis-lapis, tampilannya mirip genteng. Cahaya tidak tembus.' },
      {
        t: 'ul',
        x: [
          '**Umumnya lebih sepi** saat hujan deras dibanding lembaran logam.',
          '**Tidak berkarat,** jadi cocok untuk tempat yang lembap atau dekat dapur.',
          '**Umumnya lebih adem** di bawahnya karena panasnya tidak mudah diteruskan.',
          '**Kaku,** jadi cocok untuk kanopi datar atau miring, tetapi tidak untuk yang melengkung.',
        ],
      },
      { t: 'h2', x: 'Perbandingan singkat' },
      {
        t: 'tabel',
        kepala: ['Hal', 'Polikarbonat', 'uPVC'],
        baris: [
          ['Cahaya', 'Tembus cahaya', 'Tidak tembus cahaya'],
          ['Suhu di bawah atap', 'Bisa hangat, terutama yang bening', 'Umumnya lebih adem'],
          ['Suara hujan', 'Yang berongga lebih tenang daripada yang padat', 'Umumnya tenang'],
          ['Bentuk kanopi', 'Datar, miring, atau lengkung', 'Datar atau miring'],
          ['Perawatan', 'Cuci dengan air dan sabun lembut, jangan digosok kasar', 'Cuci dengan air dan sikat lembut'],
        ],
      },
      { t: 'h2', x: 'Cara memilih' },
      { t: 'p', x: 'Pilih polikarbonat kalau kamu ingin teras yang terang atau kanopi yang melengkung. Pilih uPVC kalau kamu ingin tempat parkir yang lebih sepi dan adem dan tidak butuh cahaya dari atas.' },
      { t: 'p', x: 'Kalau dua-duanya terasa pas, tanyakan selisih biayanya saat survei. Rangka besinya sering bisa dibuat sama, jadi atap bisa diganti nanti. Tanyakan juga apakah jarak rangkanya cocok untuk kedua jenis atap. Mutu bahan berbeda antar produsen, jadi minta contoh potongan dan pegang sendiri sebelum memutuskan.' },
      { t: 'p', x: 'Mau melihat bentuknya dulu? Coba di [Rancang Kanopi](/rancang-kanopi).' },
    ],
  },
  {
    slug: 'teralis-jendela-yang-aman-dan-bisa-dibuka',
    judul: 'Teralis jendela yang aman dan bisa dibuka',
    judulMeta: 'Teralis Jendela yang Aman dan Bisa Dibuka',
    deskripsi:
      'Teralis menahan orang luar, tetapi tidak boleh menahan penghuni saat darurat. Cara memilih motif, jarak batang, dan satu daun yang bisa dibuka.',
    tanggal: '2026-10-29',
    menit: 3,
    kategori: 'Keamanan',
    sampul: { src: 'teralis-hias', alt: 'Teralis besi tempa dengan ukiran rumit, disinari cahaya dari belakang', posisi: '50% 50%' },
    isi: [
      { t: 'p', x: 'Teralis dipasang supaya orang luar tidak bisa masuk. Tetapi teralis yang mati total juga menahan penghuni di dalam saat terjadi kebakaran. Karena itu, pikirkan jalan keluar sebelum memilih motif.' },
      { t: 'h2', x: 'Satu daun yang bisa dibuka' },
      { t: 'p', x: 'Untuk jendela kamar tidur dan ruang yang sering dipakai, minta satu daun teralis yang bisa dibuka dari dalam. Yang perlu diperhatikan:' },
      {
        t: 'ul',
        x: [
          'Engsel di satu sisi, gerendel atau kunci di sisi lain.',
          'Kuncinya bisa dibuka dari dalam dengan cepat, tanpa mencari kunci di laci.',
          'Seisi rumah tahu bagian mana yang bisa dibuka, termasuk anak yang sudah cukup besar.',
          'Tidak ada lemari atau meja yang menghalangi daun itu saat terbuka.',
        ],
      },
      { t: 'h2', x: 'Motif dan jarak batang' },
      { t: 'p', x: 'Batang tegak yang rapat paling sulit dilewati, tetapi menghalangi pandangan dan angin. Motif silang atau miring menambah kekuatan tanpa perlu terlalu banyak batang.' },
      {
        t: 'ul',
        x: [
          'Rumah dengan anak kecil atau kucing: pilih jarak antar batang yang rapat.',
          'Jendela yang butuh angin: jangan terlalu banyak hiasan supaya udara tetap lewat.',
          'Motif hias lebih lama dikerjakan karena banyak sambungan kecil.',
        ],
      },
      { t: 'foto', src: 'teralis-silang', alt: 'Jendela dengan teralis besi bermotif silang dan pot bunga di bawahnya', ket: 'Contoh motif miring dan silang pada teralis jendela.', kecil: true },
      { t: 'h2', x: 'Pasang di tempat yang kuat' },
      { t: 'p', x: 'Teralis hanya sekuat tempat ia menempel. Minta dipasang ke dinding atau kusen yang kuat, bukan hanya pada daun jendela atau kayu tipis. Bagian bawah teralis sering kena percikan hujan, jadi pastikan cat dasar anti karat sudah dikerjakan sebelum dipasang.' },
      { t: 'h2', x: 'Ukur sebelum memesan' },
      {
        t: 'ol',
        x: [
          'Ukur lebar dan tinggi lubang jendela. Catat dua kali.',
          'Cek apakah daun jendela membuka ke luar atau ke dalam. Jendela yang membuka ke dalam bisa diberi teralis di luarnya, sedangkan yang membuka ke luar biasanya perlu teralis di dalam.',
          'Foto jendela dari dalam dan dari luar, lalu kirim bersama ukurannya lewat [halaman kontak](/kontak).',
        ],
      },
      { t: 'p', x: 'Kami tetap mengukur ulang di lokasi, tetapi catatanmu membantu kami menyiapkan gambar yang mendekati.' },
    ],
  },
];

export const cariKabar = (slug) => kabar.find((k) => k.slug === slug);
