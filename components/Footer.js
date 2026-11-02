import Link from 'next/link';
import Logo from './Logo';
import { menu, site, linkWa } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="mt-24 bg-arang-950">
      <div className="bordes h-7 border-y border-arang-600 opacity-80" aria-hidden="true" />
      <div className="bungkus grid gap-10 py-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo />
          <p className="mt-5 max-w-sm text-baja-300">
            Bengkel las di {site.kota} untuk kanopi, pagar, tangga, teralis jendela, dan rangka besi. {site.tagline}
          </p>
          <a
            href={linkWa('Halo Gurat Baja, saya mau tanya soal pekerjaan las.')}
            target="_blank"
            rel="noopener noreferrer"
            className="tombol tombol-api mt-6"
          >
            Tanya lewat WhatsApp
          </a>
        </div>

        <nav aria-label="Halaman situs" className="md:col-span-3">
          <h2 className="label text-api-400">Halaman</h2>
          <ul className="mt-3">
            {menu.map((m) => (
              <li key={m.href}>
                <Link href={m.href} className="inline-block py-1.5 text-baja-300 hover:text-kertas">
                  {m.nama}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <h2 className="label text-api-400">Bengkel</h2>
          <address className="mt-3 not-italic text-baja-300">
            {site.jalan}
            <br />
            {site.kota}, {site.provinsi}
          </address>
          <p className="mt-4 text-baja-300">
            {site.jam.hari}
            <br />
            <span className="mono text-kertas">
              {site.jam.buka} sampai {site.jam.tutup} {site.jam.zona}
            </span>
          </p>
          <p className="mt-4 text-baja-300">Wilayah kerja: {site.wilayah}.</p>
        </div>
      </div>
      <div className="jejak-baja" aria-hidden="true" />
      <p className="bungkus label py-6 text-baja-400">© 2026 Gurat Baja. Usaha rekaan untuk contoh situs.</p>
    </footer>
  );
}
