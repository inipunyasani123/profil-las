'use client';
// Bilah atas: di HP berupa tombol Menu yang membuka daftar besar (enam halaman, bernomor); di layar lebar berupa deretan tautan.
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import Logo from './Logo';
import { menu } from '@/lib/data';

export default function Header() {
  const pathname = usePathname();
  const [buka, setBuka] = useState(false);
  const tombol = useRef(null);

  useEffect(() => {
    setBuka(false);
  }, [pathname]);

  useEffect(() => {
    if (!buka) return undefined;
    const tutup = (e) => {
      if (e.key === 'Escape') {
        setBuka(false);
        tombol.current?.focus();
      }
    };
    document.addEventListener('keydown', tutup);
    return () => document.removeEventListener('keydown', tutup);
  }, [buka]);

  const aktif = (href) => (href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`));

  return (
    <header className="sticky top-0 z-40 bg-arang-950">
      <div className="bungkus flex h-14 items-center justify-between gap-4 md:h-[4.25rem]">
        <Link href="/" aria-label="Gurat Baja, ke beranda" className="inline-flex min-h-11 items-center">
          <Logo />
        </Link>

        <button
          ref={tombol}
          type="button"
          aria-expanded={buka}
          aria-controls="menu-utama"
          onClick={() => setBuka((b) => !b)}
          className="inline-flex min-h-11 items-center gap-3 px-2 font-display text-[1.35rem] uppercase tracking-[0.08em] text-kertas lg:hidden"
        >
          <span>{buka ? 'Tutup' : 'Menu'}</span>
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            {buka ? <path d="M5 5L19 19M19 5L5 19" /> : <path d="M3 7H21M3 12H21M3 17H14" />}
          </svg>
        </button>

        <nav
          id="menu-utama"
          aria-label="Menu utama"
          className={`${buka ? 'block' : 'hidden'} absolute inset-x-0 top-full border-b-2 border-api-500 bg-arang-950 pb-4 lg:static lg:block lg:border-0 lg:bg-transparent lg:pb-0`}
        >
          <ul className="flex flex-col px-4 sm:px-6 lg:flex-row lg:items-center lg:gap-1 lg:px-0">
            {menu.map((m, i) => {
              const akt = aktif(m.href);
              if (m.khusus) {
                return (
                  <li key={m.href} className="mt-3 lg:ml-3 lg:mt-0">
                    <Link href={m.href} aria-current={akt ? 'page' : undefined} className="tombol tombol-api w-full lg:min-h-10 lg:w-auto lg:px-4 lg:py-2 lg:text-[1.15rem]">
                      {m.nama}
                    </Link>
                  </li>
                );
              }
              return (
                <li key={m.href}>
                  <Link
                    href={m.href}
                    aria-current={akt ? 'page' : undefined}
                    className={`relative flex min-h-14 items-center gap-4 border-b border-arang-700 font-display text-[2rem] uppercase leading-none tracking-[0.04em] lg:min-h-11 lg:border-0 lg:px-3 lg:text-[1.2rem] lg:tracking-[0.07em] ${
                      akt ? 'text-api-400 lg:text-kertas' : 'text-kertas lg:text-baja-300 lg:hover:text-api-400'
                    }`}
                  >
                    <span className="no-garis w-14 text-[2.4rem] text-arang-500 lg:hidden" data-no={String(i + 1).padStart(2, '0')} aria-hidden="true" />
                    {m.nama}
                    {akt && <span aria-hidden="true" className="absolute inset-x-3 bottom-0 hidden h-[3px] bg-api-500 lg:block" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
      <div className="jejak-baja" aria-hidden="true" />
    </header>
  );
}
