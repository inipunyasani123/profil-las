// Merender blok tulisan (lib/kabar.js) menjadi HTML. Di teks: [label](/jalan) = tautan, **tebal** = huruf tebal.
import Link from 'next/link';
import Foto from './Foto';
import { PenampangAtap } from './Gambar';

function Inline({ x }) {
  const bagian = x.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).filter(Boolean);
  return bagian.map((b, i) => {
    if (b.startsWith('**')) return <strong key={i}>{b.slice(2, -2)}</strong>;
    const m = b.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (m) return <Link key={i} href={m[2]}>{m[1]}</Link>;
    return b;
  });
}

export default function IsiTulisan({ isi }) {
  return (
    <div className="baca">
      {isi.map((b, i) => {
        switch (b.t) {
          case 'p':
            return <p key={i}><Inline x={b.x} /></p>;
          case 'h2':
            return <h2 key={i}>{b.x}</h2>;
          case 'ul':
            return <ul key={i}>{b.x.map((li, j) => <li key={j}><Inline x={li} /></li>)}</ul>;
          case 'ol':
            return <ol key={i}>{b.x.map((li, j) => <li key={j}><Inline x={li} /></li>)}</ol>;
          case 'foto':
            return (
              <figure key={i} className={b.kecil ? 'max-w-sm' : ''}>
                <div className={`petak relative ${b.kecil ? 'aspect-[3/4]' : 'aspect-[16/10]'}`}>
                  <Foto src={b.src} alt={b.alt} sizes="(min-width: 1024px) 640px, 100vw" />
                </div>
                <figcaption className="label mt-2 text-baja-400">{b.ket}</figcaption>
              </figure>
            );
          case 'tabel':
            return (
              <div key={i} className="petak petak-gelap p-2 md:p-4">
                <table>
                  <caption className="sr-only">Perbandingan singkat polikarbonat dan uPVC</caption>
                  <thead>
                    <tr>{b.kepala.map((k) => <th key={k} scope="col">{k}</th>)}</tr>
                  </thead>
                  <tbody>
                    {b.baris.map((r) => (
                      <tr key={r[0]}>
                        <th scope="row">{r[0]}</th>
                        {r.slice(1).map((c, j) => <td key={j}>{c}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case 'gambar':
            return (
              <figure key={i}>
                <div className="petak petak-gelap bordes p-4 md:p-6">
                  <PenampangAtap />
                </div>
                <figcaption className="label mt-2 text-baja-400">{b.ket}</figcaption>
              </figure>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
