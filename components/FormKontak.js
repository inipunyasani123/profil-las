'use client';
// Formulir yang menyusun pesan WhatsApp. Tidak ada yang dikirim ke server: tombol hanya membuka wa.me tanpa nomor.
import { useState } from 'react';
import { jenisPekerjaan, linkWa } from '@/lib/data';

export default function FormKontak() {
  const [f, setF] = useState({ nama: '', pekerjaan: '', ukuran: '', lokasi: '', cerita: '' });
  const ubah = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));

  const pesan = [
    f.nama.trim() ? `Halo Gurat Baja, saya ${f.nama.trim()}.` : 'Halo Gurat Baja.',
    f.pekerjaan ? `Saya mau tanya soal: ${f.pekerjaan}.` : 'Saya mau tanya soal pekerjaan las.',
    f.ukuran.trim() ? `Perkiraan ukuran: ${f.ukuran.trim()}.` : null,
    f.lokasi.trim() ? `Lokasi: ${f.lokasi.trim()}, Kediri.` : null,
    f.cerita.trim() ? `Keterangan: ${f.cerita.trim()}` : null,
    'Boleh dijadwalkan survei ukur?',
  ]
    .filter(Boolean)
    .join('\n');

  const kirim = (e) => {
    e.preventDefault();
    window.open(linkWa(pesan), '_blank', 'noopener,noreferrer');
  };

  return (
    <form onSubmit={kirim} className="grid gap-5" aria-label="Formulir pesan WhatsApp">
      <div>
        <label htmlFor="f-nama" className="label mb-2 block text-baja-300">Nama</label>
        <input id="f-nama" name="nama" type="text" autoComplete="name" required value={f.nama} onChange={ubah('nama')} className="kolom" placeholder="Nama kamu" />
      </div>
      <div>
        <label htmlFor="f-pekerjaan" className="label mb-2 block text-baja-300">Pekerjaan yang dicari</label>
        <select id="f-pekerjaan" name="pekerjaan" required value={f.pekerjaan} onChange={ubah('pekerjaan')} className="kolom">
          <option value="">Pilih salah satu</option>
          {jenisPekerjaan.map((j) => (
            <option key={j} value={j}>{j}</option>
          ))}
        </select>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="f-ukuran" className="label mb-2 block text-baja-300">Perkiraan ukuran</label>
          <input id="f-ukuran" name="ukuran" type="text" value={f.ukuran} onChange={ubah('ukuran')} className="kolom" placeholder="Contoh: 3 × 5 m" />
        </div>
        <div>
          <label htmlFor="f-lokasi" className="label mb-2 block text-baja-300">Lokasi</label>
          <input id="f-lokasi" name="lokasi" type="text" autoComplete="off" value={f.lokasi} onChange={ubah('lokasi')} className="kolom" placeholder="Kecamatan atau kelurahan" />
        </div>
      </div>
      <div>
        <label htmlFor="f-cerita" className="label mb-2 block text-baja-300">Cerita singkat</label>
        <textarea id="f-cerita" name="cerita" value={f.cerita} onChange={ubah('cerita')} className="kolom" placeholder="Misalnya: untuk parkir satu mobil, menempel di dinding depan." />
      </div>

      <div>
        <p className="label mb-2 text-baja-300" id="label-pratinjau">Pratinjau pesan</p>
        <div aria-labelledby="label-pratinjau" role="group" className="mono whitespace-pre-wrap border-l-4 border-api-500 bg-arang-900 p-4 text-[0.9rem] leading-relaxed text-kertas">
          {pesan}
        </div>
      </div>

      <div>
        <button type="submit" className="tombol tombol-api w-full text-balance sm:w-auto">Buka WhatsApp dengan pesan ini</button>
        <p className="mt-3 text-[0.95rem] text-baja-400">Tombol ini membuka WhatsApp di perangkatmu dan kamu memilih sendiri kontak tujuannya. Tidak ada data yang dikirim ke server situs ini.</p>
      </div>
    </form>
  );
}
