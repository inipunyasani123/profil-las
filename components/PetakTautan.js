// Petak foto yang seluruhnya bisa diklik (tautan meregang). Teks berada di atas gradien gelap supaya terbaca.
import Link from 'next/link';
import Foto from './Foto';

export default function PetakTautan({ foto, kicker, judul, teks, href, kelas = '', nomor, sizes, tingkat = 3, ukuranJudul = 'text-[clamp(2rem,5vw,3rem)]' }) {
  const H = `h${tingkat}`;
  return (
    <div className={`petak petak-tautan group ${kelas}`}>
      <Foto src={foto.src} alt="" sizes={sizes} posisi={foto.posisi} className="transition-transform duration-500 group-hover:scale-[1.04]" />
      <div aria-hidden="true" className="absolute inset-0 z-[1] bg-linear-to-t from-arang-950 from-8% via-arang-950/45 via-48% to-transparent" />
      <div className="absolute inset-0 z-[2] flex flex-col justify-between gap-4 p-5 md:p-6">
        <div className="flex items-start justify-between gap-3">
          {nomor ? <span className="no-garis text-api-400" data-no={nomor} aria-hidden="true" /> : <span />}
          {kicker && <span className="label bg-arang-950 px-2 py-1 text-baja-300">{kicker}</span>}
        </div>
        <div>
          <H className={`judul ${ukuranJudul}`}>
            <Link href={href}>{judul}</Link>
          </H>
          {teks && <p className="mt-2 max-w-[36ch] text-baja-300">{teks}</p>}
        </div>
      </div>
    </div>
  );
}
