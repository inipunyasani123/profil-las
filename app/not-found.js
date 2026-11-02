import Link from 'next/link';
import Percikan from '@/components/Percikan';

export const metadata = {
  title: 'Halaman Tidak Ditemukan',
  description: 'Halaman yang kamu cari tidak ada di situs Gurat Baja.',
  alternates: {},
  robots: { index: false, follow: true },
};

export default function TidakAda() {
  return (
    <section aria-labelledby="judul-404" className="bungkus pt-4 md:pt-10">
      <div className="petak petak-gelap bordes grid gap-8 p-6 md:grid-cols-12 md:p-12">
        <div className="md:col-span-8">
          <p className="label text-api-400">Kode 404</p>
          <h1 id="judul-404" className="judul mt-3 text-[clamp(3.2rem,12vw,8rem)]">Sambungan terlepas</h1>
          <p className="mt-6 max-w-xl text-lg text-baja-300">Halaman yang kamu cari tidak ketemu. Mungkin alamatnya salah ketik atau halamannya sudah dipindah.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/" className="tombol tombol-api">Kembali ke beranda</Link>
            <Link href="/layanan" className="tombol tombol-garis">Lihat layanan</Link>
            <Link href="/rancang-kanopi" className="tombol tombol-garis">Rancang kanopi</Link>
          </div>
        </div>
        <div className="flex items-center justify-center md:col-span-4">
          <Percikan animasi className="h-48 w-48 md:h-64 md:w-64" />
        </div>
      </div>
    </section>
  );
}
