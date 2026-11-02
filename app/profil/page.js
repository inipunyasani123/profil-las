import Link from 'next/link';
import Foto from '@/components/Foto';
import KepalaHalaman from '@/components/Halaman';
import Tokoh from '@/components/Tokoh';
import { site, prinsip, tim, peralatan, linkWa } from '@/lib/data';
import { metaHalaman } from '@/lib/seo';

export const metadata = metaHalaman({
  path: '/profil',
  judul: 'Profil Bengkel Las di Kediri',
  deskripsi: 'Kenalan dengan Gurat Baja, bengkel las kecil di Kediri yang mengukur di tempat, menggambar dulu, dan baru memotong besi untuk kanopi, pagar, dan tangga.',
});

export default function Profil() {
  return (
    <>
      <KepalaHalaman
        remah={[{ nama: 'Beranda', href: '/' }, { nama: 'Profil', href: '/profil' }]}
        kicker="Profil"
        judul="Bengkel kecil yang menggambar dulu"
        lead="Gurat Baja adalah bengkel las di Kediri. Kami membuat kanopi, pagar, tangga, teralis jendela, dan rangka besi untuk rumah dan usaha kecil."
      />

      <section aria-labelledby="judul-cerita" className="bungkus">
        <div className="grid grid-cols-12 gap-1.5">
          <div className="petak petak-gelap col-span-12 p-6 md:p-10 lg:col-span-7">
            <h2 id="judul-cerita" className="judul text-[clamp(2.2rem,6vw,3.5rem)]">Dari garis ke besi</h2>
            <div className="baca mt-5">
              <p>Nama kami datang dari kata <strong>gurat</strong>: garis yang digoreskan. Setiap pekerjaan kami mulai dari garis di kertas, baru kemudian di besi.</p>
              <p>Kami bekerja dalam tim kecil. Orang yang mengukur di rumahmu adalah orang yang menggambar, jadi tidak ada ukuran yang hilang di tengah jalan.</p>
              <p>Pekerjaan kami sederhana: atap untuk mobil, pagar untuk halaman, tangga untuk lantai atas, dan teralis untuk jendela. Kalau kamu belum yakin apa yang cocok, kirim foto tempatnya dan kami bantu memilih.</p>
            </div>
          </div>
          <div className="petak col-span-12 min-h-[20rem] lg:col-span-5 lg:min-h-0">
            <Foto src="pipa-tumpuk" alt="Tumpukan pipa baja berpenyangga di tepi jalan" sizes="(min-width: 1024px) 500px, 100vw" posisi="40% 60%" />
            <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-arang-950/90 via-transparent to-transparent" />
            <p className="judul absolute bottom-5 left-5 right-5 text-[2rem]">Besi disiapkan sebelum dipotong</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="judul-prinsip" className="bungkus mt-20 md:mt-28">
        <p className="label text-api-400">Cara kami bekerja</p>
        <h2 id="judul-prinsip" className="judul mt-2 text-[clamp(2.4rem,8vw,4.5rem)]">Empat kebiasaan</h2>
        <div className="petak petak-gelap bordes mt-8 p-2 md:p-4">
          <ol>
            {prinsip.map((p, i) => (
              <li key={p.no} className={`grid grid-cols-[4.5rem_1fr] items-start gap-4 bg-arang-800/95 p-4 md:grid-cols-[7rem_1fr] md:gap-8 md:p-7 ${i > 0 ? 'mt-1.5' : ''}`}>
                <span className="no-garis text-api-500" data-no={p.no} aria-hidden="true" />
                <div>
                  <h3 className="judul text-[clamp(1.8rem,4.5vw,2.6rem)]">{p.judul}</h3>
                  <p className="mt-2 max-w-xl text-baja-300">{p.isi}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="judul-tim" className="bungkus mt-20 md:mt-28">
        <p className="label text-api-400">Tim</p>
        <h2 id="judul-tim" className="judul mt-2 text-[clamp(2.4rem,8vw,4.5rem)]">Tiga peran di bengkel</h2>
        <div className="petak petak-tinggi mt-8 grid gap-8 p-6 md:grid-cols-3 md:p-10">
          {tim.map((t) => (
            <div key={t.id} className="flex flex-col">
              <div className="bordes bg-arang-800 px-6 pt-6">
                <Tokoh id={t.id} className="mx-auto max-w-[13rem]" />
              </div>
              <div className="jejak" aria-hidden="true" />
              <h3 className="judul mt-4 text-[2rem]">{t.peran}</h3>
              <p className="mt-1 text-baja-300">{t.isi}</p>
            </div>
          ))}
        </div>
        <p className="label mt-3 text-baja-400">Tokoh di atas ilustrasi buatan sendiri, bukan foto orang.</p>
      </section>

      <section aria-labelledby="judul-alat" className="bungkus mt-20 md:mt-28">
        <div className="grid grid-cols-12 gap-1.5">
          <div className="petak petak-gelap col-span-12 p-6 md:p-10 lg:col-span-5">
            <h2 id="judul-alat" className="judul text-[2.4rem]">Peralatan</h2>
            <ul className="baca mt-4">
              {peralatan.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
          <div className="petak petak-api col-span-12 p-6 md:p-10 lg:col-span-7">
            <h2 className="judul text-[2.4rem]">Di mana dan kapan</h2>
            <p className="mt-4 text-lg">
              {site.jalan}, {site.kota}, {site.provinsi}.
            </p>
            <p className="mt-2 text-lg">
              {site.jam.hari}, {site.jam.buka} sampai {site.jam.tutup} {site.jam.zona}. Wilayah kerja: {site.wilayah}.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/kontak" className="tombol tombol-gelap">Lihat halaman kontak</Link>
              <a href={linkWa('Halo Gurat Baja, saya mau tanya soal pekerjaan las.')} target="_blank" rel="noopener noreferrer" className="tombol tombol-garis">
                Tanya lewat WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
