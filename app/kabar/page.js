import KepalaHalaman from '@/components/Halaman';
import PetakTautan from '@/components/PetakTautan';
import { kabar } from '@/lib/kabar';
import { tanggalId } from '@/lib/data';
import { metaHalaman } from '@/lib/seo';

export const metadata = metaHalaman({
  path: '/kabar',
  judul: 'Kabar dan Tips Perawatan Besi',
  deskripsi: 'Tulisan singkat dari bengkel las Gurat Baja: merawat cat kanopi, memilih atap polikarbonat atau uPVC, dan membuat teralis jendela yang aman.',
});

export default function Kabar() {
  return (
    <>
      <KepalaHalaman
        remah={[{ nama: 'Beranda', href: '/' }, { nama: 'Kabar', href: '/kabar' }]}
        kicker="Kabar"
        judul="Tulisan untuk pemilik rumah"
        lead="Tips merawat besi dan memilih bahan, ditulis dengan bahasa sehari-hari."
      />
      <section aria-label="Daftar tulisan" className="bungkus">
        <div className="grid grid-cols-12 gap-1.5">
          {kabar.map((k, i) => (
            <PetakTautan
              key={k.slug}
              kelas={i === 0 ? 'col-span-12 min-h-[24rem] lg:col-span-7 lg:row-span-2 lg:min-h-0' : 'col-span-12 min-h-[16rem] lg:col-span-5'}
              foto={k.sampul}
              kicker={`${k.kategori} · ${tanggalId(k.tanggal)} · ${k.menit} menit`}
              judul={k.judul}
              teks={k.deskripsi}
              href={`/kabar/${k.slug}`}
              tingkat={2}
              sizes="(min-width: 1024px) 700px, 100vw"
              ukuranJudul={i === 0 ? 'text-[clamp(2.3rem,5.5vw,3.75rem)]' : 'text-[clamp(1.8rem,4vw,2.4rem)]'}
            />
          ))}
        </div>
      </section>
    </>
  );
}
