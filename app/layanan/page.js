import Link from 'next/link';
import Foto from '@/components/Foto';
import KepalaHalaman from '@/components/Halaman';
import GambarProyek from '@/components/Gambar';
import { layanan, bahan, proyek, linkWa } from '@/lib/data';
import { metaHalaman } from '@/lib/seo';

export const metadata = metaHalaman({
  path: '/layanan',
  judul: 'Layanan Las: Kanopi, Pagar, Tangga, Teralis',
  deskripsi: 'Kanopi, pagar, tangga, teralis jendela, dan rangka besi dari Gurat Baja di Kediri. Lihat bahan yang dipakai dan lima proyek contoh dengan gambar kerjanya.',
});

const KELAS_PROYEK = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7', 'lg:col-span-7'];

export default function Layanan() {
  return (
    <>
      <KepalaHalaman
        remah={[{ nama: 'Beranda', href: '/' }, { nama: 'Layanan', href: '/layanan' }]}
        kicker="Layanan"
        judul="Lima jenis kerja besi"
        lead="Semuanya dikerjakan dari ukuran yang kami ambil sendiri di tempatmu. Di bawah ini ada bahan yang kami pakai dan lima proyek contoh beserta gambar kerjanya."
      />

      {layanan.map((l, i) => (
        <section key={l.slug} id={l.slug} aria-labelledby={`judul-${l.slug}`} className="bungkus mt-14 scroll-mt-24 first-of-type:mt-0 md:mt-20">
          <div className="grid grid-cols-12 gap-1.5">
            <div className={`petak petak-gelap col-span-12 p-6 md:p-10 lg:col-span-7 ${i % 2 ? 'lg:order-2' : ''}`}>
              <div className="flex items-start gap-5">
                <span className="no-garis shrink-0 text-api-500" data-no={l.no} aria-hidden="true" />
                <h2 id={`judul-${l.slug}`} className="judul pt-1 text-[clamp(2.6rem,7vw,4.25rem)]">{l.nama}</h2>
              </div>
              <div className="baca mt-6">
                {l.isi.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="mt-7 grid gap-7 md:grid-cols-2">
                <div>
                  <h3 className="label text-api-400">Pilihan</h3>
                  <ul className="baca mt-3">
                    {l.pilihan.map((x) => <li key={x}>{x}</li>)}
                  </ul>
                </div>
                <div>
                  <h3 className="label text-api-400">Yang perlu kamu tentukan</h3>
                  <ul className="baca mt-3">
                    {l.tentukan.map((x) => <li key={x}>{x}</li>)}
                  </ul>
                </div>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                {l.slug === 'kanopi' ? (
                  <Link href="/rancang-kanopi" className="tombol tombol-api">Rancang kanopi</Link>
                ) : (
                  <a href={linkWa(`Halo Gurat Baja, saya mau tanya soal ${l.nama.toLowerCase()}.`)} target="_blank" rel="noopener noreferrer" className="tombol tombol-api">
                    Tanya lewat WhatsApp
                  </a>
                )}
              </div>
            </div>
            <div className={`petak col-span-12 min-h-[16rem] sm:min-h-[22rem] lg:col-span-5 lg:min-h-0 ${i % 2 ? 'lg:order-1' : ''}`}>
              <Foto src={l.foto.src} alt={l.foto.alt} sizes="(min-width: 1024px) 500px, 100vw" posisi={l.foto.posisi} />
            </div>
          </div>
        </section>
      ))}

      <section id="bahan" aria-labelledby="judul-bahan" className="bungkus mt-20 scroll-mt-24 md:mt-28">
        <p className="label text-api-400">Bahan</p>
        <h2 id="judul-bahan" className="judul mt-2 text-[clamp(2.4rem,8vw,4.5rem)]">Bahan yang kami pakai</h2>
        <p className="mt-4 max-w-2xl text-lg text-baja-300">Semua bahan di sini umum dan tanpa merek. Pilihan akhirnya kita tentukan bersama setelah survei.</p>
        <div className="petak petak-gelap bordes mt-8 p-2 md:p-4">
          <ul className="grid gap-1.5">
            {bahan.map((b) => (
              <li key={b.nama} className="grid gap-2 bg-arang-800/95 p-4 md:grid-cols-[14rem_1fr_1.3fr] md:gap-8 md:p-5">
                <h3 className="judul text-[1.7rem]">{b.nama}</h3>
                <p>
                  <span className="label block text-baja-400">Dipakai untuk</span>
                  {b.untuk}
                </p>
                <p className="text-baja-300">{b.catatan}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="proyek" aria-labelledby="judul-proyek" className="bungkus mt-20 scroll-mt-24 md:mt-28">
        <p className="label text-api-400">Gambar kerja</p>
        <h2 id="judul-proyek" className="judul mt-2 text-[clamp(2.4rem,8vw,4.5rem)]">Proyek contoh</h2>
        <p className="mt-4 max-w-2xl text-lg text-baja-300">
          Kelima proyek di bawah ini rekaan untuk memperlihatkan cara kami menggambar. Garis putih adalah rangkanya, garis oranye adalah ukuran dan bagian yang bergerak.
        </p>
        <div className="mt-8 grid grid-cols-12 gap-1.5">
          {proyek.map((p, i) => (
            <article key={p.id} className={`petak petak-gelap col-span-12 flex flex-col p-4 md:p-6 ${KELAS_PROYEK[i]}`}>
              <div className="bordes grid flex-1 place-items-center p-3 md:p-4">
                <GambarProyek id={p.id} />
              </div>
              <p className="label mt-5 text-api-400">{p.ukuran} · {p.ciri}</p>
              <h3 className="judul mt-1 text-[clamp(1.9rem,4vw,2.4rem)]">{p.judul}</h3>
              <p className="mt-2 max-w-xl text-baja-300">{p.isi}</p>
              <p className="label mt-3 text-baja-400">Lama kerja contoh: {p.lama}</p>
            </article>
          ))}
          <div className="petak petak-api bordes-api col-span-12 flex flex-col justify-between gap-6 p-6 md:p-8 lg:col-span-5">
            <div>
              <h3 className="judul text-[2.2rem]">Mau digambar untuk tempatmu?</h3>
              <p className="mt-3 text-lg">Kirim foto dan perkiraan ukuran. Kami datang mengukur, lalu menggambar seperti di atas.</p>
            </div>
            <Link href="/kontak" className="tombol tombol-gelap self-start">Hubungi kami</Link>
          </div>
        </div>
      </section>
    </>
  );
}
