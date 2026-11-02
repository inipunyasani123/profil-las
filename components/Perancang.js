'use client';
// Alat Rancang Kanopi: pilih model, ukuran, warna cat, dan atap; gambar, ringkasan, dan perkiraan biaya contoh berubah langsung.
import { useEffect, useState } from 'react';
import GambarKanopi, { MiniModel } from './GambarKanopi';
import {
  MODEL, WARNA, ATAP, BATAS, LABEL_HITUNG, LABEL_TARIF, klamp, fmtM, rupiah, hitung, ringkasan, linkSurvei, cariModel, cariAtap,
} from '@/lib/kanopi';

function ContohAtap({ id }) {
  return (
    <svg viewBox="0 0 44 30" width="44" height="30" aria-hidden="true" className="mt-0.5 shrink-0">
      {id === 'poli' && (
        <>
          <rect width="44" height="30" fill="#7fb4c8" fillOpacity=".45" stroke="#a8a193" />
          <path d="M8 0V30M16 0V30M24 0V30M32 0V30M40 0V30" stroke="#fff" strokeOpacity=".7" />
        </>
      )}
      {id === 'upvc' && (
        <>
          <rect width="44" height="30" fill="#a08f76" stroke="#a8a193" />
          <path d="M0 8Q5.5 3 11 8T22 8T33 8T44 8M0 18Q5.5 13 11 18T22 18T33 18T44 18M0 28Q5.5 23 11 28T22 28T33 28T44 28" fill="none" stroke="#6c5d48" strokeWidth="1.6" />
        </>
      )}
      {id === 'spandek' && (
        <>
          <rect width="44" height="30" fill="#bcc1c8" stroke="#a8a193" />
          <path d="M6 0V30M13 0V30M20 0V30M27 0V30M34 0V30M41 0V30" stroke="#868d96" strokeWidth="2" />
        </>
      )}
    </svg>
  );
}

function KotakBiaya({ h, link }) {
  return (
    <div className="petak petak-api p-5 md:p-6 lg:grid lg:grid-cols-[1fr_auto] lg:items-end lg:gap-x-6 lg:py-5">
      <div>
        <p className="label">Perkiraan biaya contoh</p>
        <p className="mt-1 font-display text-[clamp(2.4rem,8vw,3.6rem)] leading-none lg:text-[3.2rem]">
          <bdi>{rupiah(h.total)}</bdi>
        </p>
        <p className="mono mt-1 text-[0.9rem]">
          Kisaran <bdi>{rupiah(h.bawah)}</bdi> sampai <bdi>{rupiah(h.atas)}</bdi>
        </p>
        <p className="label mt-3 border-t-2 border-arang-950 pt-2 font-medium">{LABEL_HITUNG}</p>
      </div>
      <a href={link} target="_blank" rel="noopener noreferrer" className="tombol tombol-gelap mt-4 w-full lg:mt-0 lg:w-56">
        Minta survei ukur lewat WhatsApp
      </a>
    </div>
  );
}

function Ukuran({ id, label, nilai, teks, setTeks, setNilai, batas }) {
  const [min, max] = batas;
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={`in-${id}`} className="font-display text-[1.4rem] uppercase tracking-wide">{label}</label>
        <div className="flex items-center gap-2">
          <input
            id={`in-${id}`}
            type="number"
            inputMode="decimal"
            min={min}
            max={max}
            step="0.1"
            value={teks}
            onChange={(e) => {
              setTeks(e.target.value);
              const n = parseFloat(e.target.value);
              if (!Number.isNaN(n)) setNilai(klamp(Math.round(n * 10) / 10, batas));
            }}
            onBlur={() => setTeks(String(nilai))}
            className="kolom !min-h-11 !w-24 text-right mono"
          />
          <span className="mono text-baja-300">m</span>
        </div>
      </div>
      <input
        type="range"
        className="geser mt-1"
        min={min}
        max={max}
        step="0.1"
        value={nilai}
        aria-label={`Geser ${label.toLowerCase()} kanopi`}
        aria-valuetext={`${fmtM(nilai)} meter`}
        onChange={(e) => {
          const n = parseFloat(e.target.value);
          setNilai(n);
          setTeks(String(n));
        }}
      />
      <p className="label text-baja-400">Antara {fmtM(min)} dan {fmtM(max)} m</p>
    </div>
  );
}

export default function Perancang() {
  const [model, setModel] = useState('lengkung');
  const [lebar, setLebar] = useState(3);
  const [panjang, setPanjang] = useState(5);
  const [teksLebar, setTeksLebar] = useState('3');
  const [teksPanjang, setTeksPanjang] = useState('5');
  const [warna, setWarna] = useState('hitam');
  const [atap, setAtap] = useState('poli');

  // Tautan cepat dari beranda: /rancang-kanopi?model=datar
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const m = q.get('model');
    if (MODEL.some((x) => x.id === m)) setModel(m);
  }, []);

  const atapAktif = model === 'lengkung' && cariAtap(atap).bukanLengkung ? 'poli' : atap;
  const s = { model, lebar, panjang, warna, atap: atapAktif };
  const h = hitung(s);
  const ring = ringkasan(s);
  const link = linkSurvei(s);

  return (
    <div className="bungkus">
      <div className="grid gap-1.5 lg:grid-cols-12 lg:items-start">
        {/* Pratinjau: menempel di atas saat menggulir kontrol */}
        <div className="z-30 grid gap-1.5 tinggi:sticky tinggi:top-[4.125rem] md:tinggi:top-[4.875rem] lg:order-2 lg:col-span-7 lg:tinggi:top-[5.5rem]">
          <figure className="petak petak-kertas p-2 md:p-4">
            <GambarKanopi {...s} gaya="kertas" className="tinggi:max-h-[38svh] lg:tinggi:max-h-[calc(100svh-21.5rem)]" />
            <figcaption className="label mt-1 px-1 text-arang-600 max-lg:hidden">
              Gambar berubah mengikuti pilihanmu. Bentuk akhir ditentukan setelah survei.
            </figcaption>
          </figure>
          <div className="hidden lg:block">
            <KotakBiaya h={h} link={link} />
          </div>
        </div>

        {/* Kontrol */}
        <div className="grid gap-1.5 lg:order-1 lg:col-span-5">
          <fieldset className="petak petak-gelap p-4 md:p-5">
            <legend className="label mb-3 text-api-400">1 · Model</legend>
            <div className="grid grid-cols-3 gap-2">
              {MODEL.map((m) => (
                <label key={m.id} className="block">
                  <input type="radio" name="model" value={m.id} checked={model === m.id} onChange={() => setModel(m.id)} className="peer sr-only" />
                  <span className="pilih-kotak p-3 text-center">
                    <MiniModel model={m.id} className="mx-auto w-14 text-kertas md:w-16" />
                    <span className="mt-2 block font-display text-[1.35rem] uppercase tracking-wide">{m.nama}</span>
                  </span>
                </label>
              ))}
            </div>
            <p className="mt-3 text-baja-300">{cariModel(model).ket}</p>
          </fieldset>

          <fieldset className="petak petak-gelap p-4 md:p-5">
            <legend className="label mb-3 text-api-400">2 · Ukuran</legend>
            <div className="grid gap-5">
              <Ukuran id="lebar" label="Lebar" nilai={lebar} teks={teksLebar} setTeks={setTeksLebar} setNilai={setLebar} batas={BATAS.lebar} />
              <Ukuran id="panjang" label="Panjang" nilai={panjang} teks={teksPanjang} setTeks={setTeksPanjang} setNilai={setPanjang} batas={BATAS.panjang} />
            </div>
          </fieldset>

          <fieldset className="petak petak-gelap p-4 md:p-5">
            <legend className="label mb-3 text-api-400">3 · Warna cat</legend>
            <div className="grid grid-cols-3 gap-2">
              {WARNA.map((w) => (
                <label key={w.id} className="block">
                  <input type="radio" name="warna" value={w.id} checked={warna === w.id} onChange={() => setWarna(w.id)} className="peer sr-only" />
                  <span className="pilih-kotak flex flex-col items-stretch gap-2 p-2">
                    <span className="block h-9 w-full" style={{ background: w.hex, boxShadow: 'inset 0 0 0 1px rgba(241,235,221,.35)' }} />
                    <span className="text-center text-[0.8125rem] leading-tight">{w.nama}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="petak petak-gelap p-4 md:p-5">
            <legend className="label mb-3 text-api-400">4 · Jenis atap</legend>
            <div className="grid gap-2">
              {ATAP.map((a) => {
                const mati = model === 'lengkung' && a.bukanLengkung;
                return (
                  <label key={a.id} className="block">
                    <input type="radio" name="atap" value={a.id} disabled={mati} checked={atapAktif === a.id} onChange={() => setAtap(a.id)} className="peer sr-only" />
                    <span className="pilih-kotak flex items-start gap-3 p-3">
                      <ContohAtap id={a.id} />
                      <span>
                        <span className="block font-display text-[1.35rem] uppercase leading-none tracking-wide">{a.nama}</span>
                        <span className="mt-1 block text-[0.95rem] leading-snug text-baja-300">
                          {a.ket}
                          {mati && ' Tidak cocok untuk model lengkung.'}
                        </span>
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        </div>
      </div>

      {/* Hasil */}
      <div className="mt-1.5 grid gap-1.5 lg:grid-cols-12">
        <div className="lg:hidden">
          <KotakBiaya h={h} link={link} />
        </div>

        <section aria-labelledby="judul-ringkasan" className="petak petak-gelap p-5 md:p-7 lg:col-span-5">
          <h2 id="judul-ringkasan" className="judul text-[2.2rem]">Ringkasan spesifikasi</h2>
          <dl className="mt-4">
            {ring.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-3 border-b border-arang-600 py-2.5 last:border-0">
                <dt className="label pt-1 text-baja-400">{k}</dt>
                <dd><bdi>{v}</bdi></dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-[0.95rem] text-baja-400">Ukuran akhir, jumlah tiang, dan penampang besi ditentukan setelah survei ukur di lokasi.</p>
        </section>

        <section aria-labelledby="judul-rincian" className="petak petak-tinggi p-5 md:p-7 lg:col-span-7">
          <h2 id="judul-rincian" className="judul text-[2.2rem]">Rincian perkiraan</h2>
          <p className="label mt-2 text-api-400">{LABEL_HITUNG}</p>
          <ul className="mt-4">
            {h.baris.map((b) => (
              <li key={b.k} className="flex items-start justify-between gap-4 border-b border-arang-500 py-3">
                <div>
                  <p className="font-semibold">{b.k}</p>
                  <p className="mono text-[0.8125rem] text-baja-400">
                    <bdi>{fmtM(h.luas)} m² × {rupiah(b.tarif)}/m²</bdi>
                  </p>
                </div>
                <p className="mono whitespace-nowrap font-medium"><bdi>{rupiah(b.v)}</bdi></p>
              </li>
            ))}
            <li className="flex items-center justify-between gap-4 pt-4">
              <p className="font-display text-[1.6rem] uppercase tracking-wide">Jumlah</p>
              <p className="mono whitespace-nowrap text-lg font-medium text-api-400"><bdi>{rupiah(h.total)}</bdi></p>
            </li>
          </ul>
          <p className="label mt-4 text-baja-300">Tarif per m² di atas: {LABEL_TARIF}.</p>
        </section>
      </div>
    </div>
  );
}
