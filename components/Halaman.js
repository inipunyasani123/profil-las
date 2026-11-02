// Kepala halaman dalam (jejak halaman, label, judul besar, kalimat pembuka) dan jejak halaman.
import Link from 'next/link';
import JsonLd from './JsonLd';
import { jsonLdRemah } from '@/lib/seo';

export function Remah({ items }) {
  return (
    <nav aria-label="Jejak halaman">
      <ol className="label flex flex-wrap items-center gap-x-2 text-baja-400">
        {items.map((it, i) => {
          const akhir = i === items.length - 1;
          return (
            <li key={it.href} className="flex items-center gap-x-2">
              {i > 0 && <span aria-hidden="true" className="text-arang-500">/</span>}
              {akhir ? (
                <span aria-current="page" className="text-kertas">{it.nama}</span>
              ) : (
                <Link href={it.href} className="inline-block py-2 hover:text-api-400">{it.nama}</Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default function KepalaHalaman({ remah, kicker, judul, lead }) {
  return (
    <header className="bungkus pb-8 pt-4 md:pb-12 md:pt-8">
      <JsonLd data={jsonLdRemah(remah)} />
      <Remah items={remah} />
      <p className="label mt-8 text-api-400 md:mt-12">{kicker}</p>
      <h1 className="judul mt-3 max-w-5xl text-[clamp(2.9rem,10.5vw,6.5rem)]">{judul}</h1>
      {lead && <p className="mt-6 max-w-2xl text-lg text-baja-300 md:text-xl">{lead}</p>}
      <div className="jejak mt-10" aria-hidden="true" />
    </header>
  );
}
