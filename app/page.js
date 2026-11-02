import Link from 'next/link';
import Foto from '@/components/Foto';
import GambarKanopi, { MiniModel } from '@/components/GambarKanopi';
import Percikan from '@/components/Percikan';
import PetakTautan from '@/components/PetakTautan';
import { site, layanan, bahan, proses, linkWa, tanggalId } from '@/lib/data';
import { kabar } from '@/lib/kabar';
import { MODEL } from '@/lib/kanopi';
import { metaHalaman } from '@/lib/seo';

export const metadata = metaHalaman({ path: '', deskripsi: site.deskripsi });

const kanopi = layanan[0];
const lainnya = layanan.slice(1);

export default function Beranda() {
  return (
    <>
      {/* ===== Lembar utama: judul, gambar kerja, meteran, jam kerja ===== */}
      <section aria-labelledby="judul-beranda" className="bungkus pt-2 md:pt-4">
        <div className="grid grid-cols-12 gap-1.5">
          <div className="petak petak-gelap col-span-12 flex flex-col justify-between gap-10 p-6 pb-0 md:p-10 md:pb-0 lg:col-span-7 lg:row-span-2">
            <div>
              <h1 id="judul-beranda" className="judul">
                <span className="label block pb-5 tracking-[0.14em] text-api-400">
                  Bengkel las di Kediri<span className="sr-only">:</span>
                </span>
                <span className="block text-[clamp(3.6rem,15.5vw,7rem)]">Kanopi<span className="sr-only">,</span></span>
                <span className="block text-[clamp(3.6rem,15.5vw,7rem)]">Pagar<span className="sr-only">,</span></span>
                <span className="block text-[clamp(3.6rem,15.5vw,7rem)]">Tangga<span className="sr-only">,</span></span>
                <span className="block text-[clamp(3.6rem,15.5vw,7rem)]">Teralis<span className="text-api-500">.</span></span>
              </h1>
              <p className="mt-7 max-w-md text-lg text-baja-300 md:text-xl">
                Kami ukur di rumahmu, gambar dulu, baru dilas. Kamu lihat bentuknya sebelum besi dipotong.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/rancang-kanopi" className="tombol tombol-api">Rancang kanopi</Link>
                <a href={linkWa('Halo Gurat Baja, saya mau tanya soal pekerjaan las.')} target="_blank" rel="noopener noreferrer" className="tombol tombol-garis">
                  Tanya lewat WhatsApp
                </a>
              </div>
            </div>
            <div className="penggaris -mx-6 md:-mx-10" aria-hidden="true" />
          </div>

          <div className="petak petak-gelap bordes col-span-12 flex flex-col justify-between gap-3 p-3 md:p-5 lg:col-span-5">
            <div className="my-auto">
              <GambarKanopi gaya="garis" gurat ukuran={false} model="lengkung" lebar={3} panjang={5} atap="poli" />
            </div>
            <Percikan animasi className="absolute right-2 top-2 h-20 w-20 md:h-24 md:w-24" />
            <p className="label relative text-balance text-baja-300">Gambar kerja contoh: kanopi lengkung 3 × 5 m</p>
          </div>

          <div className="petak col-span-7 min-h-[11rem] lg:col-span-3 lg:min-h-0">
            <Foto src="meteran" alt="Gulungan pita ukur putih bertanda angka di atas latar hitam" sizes="(min-width: 1024px) 300px, 60vw" priority posisi="50% 50%" />
            <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-arang-950/90 via-transparent to-transparent" />
            <p className="judul absolute bottom-4 left-4 right-4 text-[1.9rem]">Ukur dulu, baru potong</p>
          </div>

          <div className="petak petak-tinggi bordes col-span-5 flex flex-col justify-between gap-6 p-4 lg:col-span-2">
            <p className="label text-api-400">Jam kerja</p>
            <p className="judul text-[2rem] leading-[0.95]">
              Sen<span aria-hidden="true">–</span>
              <span className="sr-only"> sampai </span>Sab
            </p>
            <p className="mono text-[0.85rem] text-kertas">
              {site.jam.buka} sampai {site.jam.tutup} {site.jam.zona}
            </p>
          </div>
        </div>
      </section>

      {/* ===== Pekerjaan: mosaik lima jenis kerja + bahan + ajakan rancang ===== */}
      <section id="pekerjaan" aria-labelledby="judul-pekerjaan" className="bungkus mt-20 scroll-mt-24 md:mt-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="label text-api-400">Pekerjaan</p>
            <h2 id="judul-pekerjaan" className="judul mt-2 text-[clamp(2.4rem,8vw,4.5rem)]">Lima jenis kerja besi</h2>
          </div>
          <Link href="/layanan" className="tombol tombol-garis">Semua layanan</Link>
        </div>

        <div className="mt-8 grid grid-cols-12 gap-1.5">
          <PetakTautan
            kelas="col-span-12 min-h-[23rem] lg:col-span-7 lg:row-span-2 lg:min-h-0"
            foto={kanopi.foto}
            nomor={kanopi.no}
            judul={kanopi.nama}
            teks={kanopi.ringkas}
            href={`/layanan#${kanopi.slug}`}
            sizes="(min-width: 1024px) 700px, 100vw"
            ukuranJudul="text-[clamp(2.6rem,7vw,4.5rem)]"
          />
          {lainnya.slice(0, 2).map((l) => (
            <PetakTautan
              key={l.slug}
              kelas="col-span-12 min-h-[16rem] sm:col-span-6 lg:col-span-5"
              foto={l.foto}
              nomor={l.no}
              judul={l.nama}
              teks={l.ringkas}
              href={`/layanan#${l.slug}`}
              sizes="(min-width: 1024px) 500px, (min-width: 640px) 50vw, 100vw"
            />
          ))}
          {lainnya.slice(2).map((l, i) => (
            <PetakTautan
              key={l.slug}
              kelas={`col-span-12 min-h-[16rem] sm:col-span-6 ${i === 0 ? 'lg:col-span-5' : 'lg:col-span-4'}`}
              foto={l.foto}
              nomor={l.no}
              judul={l.nama}
              teks={l.ringkas}
              href={`/layanan#${l.slug}`}
              sizes="(min-width: 1024px) 500px, (min-width: 640px) 50vw, 100vw"
            />
          ))}

          <div className="petak bordes col-span-12 flex min-h-[16rem] flex-col justify-between gap-5 p-5 md:p-6 lg:col-span-3">
            <div>
              <p className="label text-api-400">Bahan</p>
              <h3 className="judul mt-2 text-[2rem]">Yang kami pakai</h3>
            </div>
            <ul className="text-baja-300">
              {bahan.slice(0, 5).map((b) => (
                <li key={b.nama} className="border-t border-arang-500 py-1.5">{b.nama}</li>
              ))}
            </ul>
            <Link href="/layanan#bahan" className="mono inline-block py-1 text-[0.9rem] text-api-300 underline underline-offset-4 hover:text-kertas">
              Lihat semua bahan
            </Link>
          </div>

          <div className="petak petak-api bordes-api col-span-12 grid gap-8 p-6 md:p-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="label">Coba sendiri</p>
              <h3 className="judul mt-2 text-[clamp(2.4rem,6.5vw,4.25rem)]">Rancang kanopimu di layar</h3>
              <p className="mt-4 max-w-md text-lg">
                Pilih model, ukuran, warna cat, dan atap. Gambarnya berubah langsung, lengkap dengan perkiraan biaya contoh.
              </p>
              <Link href="/rancang-kanopi" className="tombol tombol-gelap mt-6">Mulai merancang</Link>
            </div>
            <ul className="grid grid-cols-3 gap-2 lg:col-span-6 lg:self-center">
              {MODEL.map((m) => (
                <li key={m.id}>
                  <Link href={`/rancang-kanopi?model=${m.id}`} className="block bg-arang-950 p-3 text-kertas transition-colors hover:bg-arang-800 focus-visible:outline-arang-950">
                    <MiniModel model={m.id} className="mx-auto w-full max-w-[5.5rem] text-api-400" />
                    <span className="judul mt-2 block text-center text-[1.4rem]">{m.nama}</span>
                    <span className="sr-only"> dalam alat rancang kanopi</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ===== Alur kerja ===== */}
      <section id="cara-kerja" aria-labelledby="judul-cara" className="bungkus mt-20 scroll-mt-24 md:mt-28">
        <p className="label text-api-400">Cara kerja</p>
        <h2 id="judul-cara" className="judul mt-2 text-[clamp(2.4rem,8vw,4.5rem)]">Dari ukur sampai pasang</h2>
        <div className="mt-8 grid grid-cols-12 gap-1.5">
          <div className="petak petak-gelap col-span-12 p-3 md:p-7 lg:col-span-8">
            <table className="blok-judul">
              <caption className="sr-only">Lima tahap pekerjaan dan perkiraan lamanya</caption>
              <thead>
                <tr>
                  <th scope="col">Tahap</th>
                  <th scope="col">Yang terjadi</th>
                  <th scope="col" className="hidden md:table-cell">Lama (contoh)</th>
                </tr>
              </thead>
              <tbody>
                {proses.map((p) => (
                  <tr key={p.tahap}>
                    <th scope="row">{p.tahap}</th>
                    <td>
                      {p.isi}
                      <span className="label mt-1 block text-baja-400 md:hidden">Lama contoh: {p.lama}</span>
                    </td>
                    <td className="mono hidden whitespace-nowrap text-[0.9rem] text-baja-300 md:table-cell">{p.lama}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="label mt-4 px-3 text-baja-400">Lama kerja hanya contoh. Waktu sebenarnya tergantung ukuran dan jumlah pekerjaan.</p>
          </div>
          <div className="petak col-span-12 min-h-[18rem] lg:col-span-4 lg:min-h-0">
            <Foto src="balok-oranye" alt="Deretan batang baja berkarat oranye dilihat dari dekat" sizes="(min-width: 1024px) 400px, 100vw" />
            <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-arang-950/90 via-arang-950/10 to-transparent" />
            <p className="judul absolute bottom-5 left-5 right-5 text-[2.2rem]">Dari batang besi menjadi rangka</p>
          </div>
        </div>
      </section>

      {/* ===== Kabar ===== */}
      <section id="kabar" aria-labelledby="judul-kabar" className="bungkus mt-20 scroll-mt-24 md:mt-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="label text-api-400">Kabar</p>
            <h2 id="judul-kabar" className="judul mt-2 text-[clamp(2.4rem,8vw,4.5rem)]">Tulisan untuk pemilik rumah</h2>
          </div>
          <Link href="/kabar" className="tombol tombol-garis">Semua tulisan</Link>
        </div>
        <div className="mt-8 grid grid-cols-12 gap-1.5">
          {kabar.map((k, i) => (
            <PetakTautan
              key={k.slug}
              kelas={i === 0 ? 'col-span-12 min-h-[22rem] lg:col-span-6 lg:row-span-2 lg:min-h-0' : 'col-span-12 min-h-[14rem] lg:col-span-6'}
              foto={k.sampul}
              kicker={`${k.kategori} · ${tanggalId(k.tanggal)}`}
              judul={k.judul}
              href={`/kabar/${k.slug}`}
              sizes="(min-width: 1024px) 600px, 100vw"
              ukuranJudul={i === 0 ? 'text-[clamp(2.2rem,5vw,3.5rem)]' : 'text-[clamp(1.7rem,4vw,2.4rem)]'}
            />
          ))}
        </div>
      </section>

      {/* ===== Ajakan kontak ===== */}
      <section aria-labelledby="judul-hubungi" className="bungkus mt-20 md:mt-28">
        <div className="petak petak-tinggi bordes grid gap-8 p-6 md:grid-cols-12 md:p-12">
          <h2 id="judul-hubungi" className="judul text-[clamp(2.3rem,6.5vw,4.5rem)] md:col-span-8">
            Punya ukuran atau foto tempatnya? Kirim lewat WhatsApp.
          </h2>
          <div className="flex flex-col gap-3 md:col-span-4 md:justify-end">
            <a href={linkWa('Halo Gurat Baja, saya mau minta survei ukur.')} target="_blank" rel="noopener noreferrer" className="tombol tombol-api">
              Tanya lewat WhatsApp
            </a>
            <Link href="/kontak" className="tombol tombol-garis">Isi formulir</Link>
          </div>
        </div>
      </section>
    </>
  );
}
