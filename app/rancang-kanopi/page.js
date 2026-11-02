import KepalaHalaman from '@/components/Halaman';
import Perancang from '@/components/Perancang';
import { metaHalaman } from '@/lib/seo';

export const metadata = metaHalaman({
  path: '/rancang-kanopi',
  judul: 'Rancang Kanopi: Coba Model, Ukuran, Warna',
  deskripsi: 'Rancang kanopimu di layar: pilih model datar, lengkung, atau miring, lalu atur ukuran, warna cat, dan atap. Ada ringkasan dan perkiraan biaya contoh.',
});

export default function RancangKanopi() {
  return (
    <div className="halaman-rancang">
      <KepalaHalaman
        remah={[{ nama: 'Beranda', href: '/' }, { nama: 'Rancang Kanopi', href: '/rancang-kanopi' }]}
        kicker="Rancang Kanopi"
        judul="Coba bentuk kanopimu"
        lead="Pilih model, ukuran, warna cat, dan atap. Gambarnya berubah langsung, lengkap dengan ringkasan dan perkiraan biaya contoh."
      />
      <Perancang />
      <section aria-labelledby="judul-catatan" className="bungkus mt-12">
        <h2 id="judul-catatan" className="label text-api-400">Cara membaca hasil</h2>
        <div className="baca mt-3 max-w-2xl">
          <p>Gambar dan angka di halaman ini hanya contoh supaya kamu punya bayangan awal. Ukuran akhir, jumlah tiang, penampang besi, dan biaya ditentukan setelah kami mengukur di lokasimu.</p>
          <p>Tombol survei membuka WhatsApp dengan pesan yang sudah berisi pilihanmu. Kamu masih bisa mengubahnya sebelum mengirim.</p>
        </div>
      </section>
    </div>
  );
}
