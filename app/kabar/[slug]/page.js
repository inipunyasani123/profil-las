import Link from 'next/link';
import { notFound } from 'next/navigation';
import Foto from '@/components/Foto';
import { Remah } from '@/components/Halaman';
import IsiTulisan from '@/components/IsiTulisan';
import JsonLd from '@/components/JsonLd';
import { kabar, cariKabar } from '@/lib/kabar';
import { tanggalId, linkWa } from '@/lib/data';
import { metaHalaman, jsonLdArtikel, jsonLdRemah } from '@/lib/seo';

export function generateStaticParams() {
  return kabar.map((k) => ({ slug: k.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const k = cariKabar(slug);
  if (!k) return {};
  return metaHalaman({
    path: `/kabar/${k.slug}`,
    judul: k.judulMeta,
    deskripsi: k.deskripsi,
    tipe: 'article',
    tambahan: { publishedTime: k.tanggal, modifiedTime: k.tanggal },
  });
}

export default async function Tulisan({ params }) {
  const { slug } = await params;
  const k = cariKabar(slug);
  if (!k) notFound();
  const remah = [{ nama: 'Beranda', href: '/' }, { nama: 'Kabar', href: '/kabar' }, { nama: k.judul, href: `/kabar/${k.slug}` }];
  const lain = kabar.filter((x) => x.slug !== k.slug);

  return (
    <article>
      <JsonLd data={jsonLdArtikel(k)} />
      <JsonLd data={jsonLdRemah(remah)} />
      <header className="bungkus pb-8 pt-4 md:pb-10 md:pt-8">
        <Remah items={remah} />
        <p className="label mt-8 text-api-400 md:mt-12">
          {k.kategori} · <time dateTime={k.tanggal}>{tanggalId(k.tanggal)}</time> · {k.menit} menit baca
        </p>
        <h1 className="judul mt-3 max-w-4xl text-[clamp(2.6rem,8.5vw,5.5rem)]">{k.judul}</h1>
        <p className="mt-6 max-w-2xl text-lg text-baja-300 md:text-xl">{k.deskripsi}</p>
        <div className="jejak mt-10" aria-hidden="true" />
      </header>

      <div className="bungkus">
        <div className="petak aspect-[4/3] sm:aspect-[16/9] lg:aspect-[16/7]">
          <Foto src={k.sampul.src} alt={k.sampul.alt} sizes="(min-width: 1280px) 1216px, 100vw" posisi={k.sampul.posisi} priority />
        </div>
      </div>

      <div className="bungkus mt-10 grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="min-w-0 lg:col-span-8">
          <IsiTulisan isi={k.isi} />
        </div>
        <aside aria-label="Tulisan lain dan ajakan" className="grid content-start gap-1.5 lg:col-span-4">
          <div className="petak petak-api p-6">
            <h2 className="judul text-[1.9rem]">Ada pertanyaan?</h2>
            <p className="mt-2">Kirim foto dan ukuran tempatmu. Kami lihat dulu sebelum kamu memutuskan.</p>
            <a href={linkWa(`Halo Gurat Baja, saya baru membaca tulisan "${k.judulMeta}" dan mau bertanya.`)} target="_blank" rel="noopener noreferrer" className="tombol tombol-gelap mt-5 w-full">
              Tanya lewat WhatsApp
            </a>
          </div>
          <div className="petak petak-gelap p-6">
            <h2 className="label text-api-400">Tulisan lain</h2>
            <ul className="mt-2">
              {lain.map((x) => (
                <li key={x.slug} className="border-t border-arang-600 first:border-0">
                  <Link href={`/kabar/${x.slug}`} className="block py-3 hover:text-api-300">
                    <span className="judul block text-[1.5rem]">{x.judul}</span>
                    <span className="label mt-1 block text-baja-400">{tanggalId(x.tanggal)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </article>
  );
}
