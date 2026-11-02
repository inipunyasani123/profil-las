// Data dan hitungan untuk halaman Rancang Kanopi. Semua angka harga di sini hanya CONTOH perhitungan.
import { linkWa } from './data';

export const MODEL = [
  { id: 'datar', nama: 'Datar', ket: 'Atap hampir rata dengan kemiringan kecil agar air mengalir.', tarif: 210000 },
  { id: 'lengkung', nama: 'Lengkung', ket: 'Atap melengkung. Terasa lapang dan cocok untuk carport.', tarif: 290000 },
  { id: 'miring', nama: 'Miring', ket: 'Satu sisi lebih tinggi. Cocok menempel di dinding rumah.', tarif: 200000 },
];

export const WARNA = [
  { id: 'hitam', nama: 'Hitam doff', hex: '#1b1a18' },
  { id: 'grafit', nama: 'Abu grafit', hex: '#4a4f57' },
  { id: 'gading', nama: 'Putih gading', hex: '#ece6d6' },
  { id: 'kopi', nama: 'Cokelat kopi', hex: '#5b3b29' },
  { id: 'botol', nama: 'Hijau botol', hex: '#1f4a38' },
  { id: 'dongker', nama: 'Biru dongker', hex: '#1f3159' },
];

export const ATAP = [
  { id: 'poli', nama: 'Polikarbonat', ket: 'Tembus cahaya, ringan, bisa dilengkungkan.', tarif: 150000 },
  { id: 'upvc', nama: 'uPVC', ket: 'Tidak tembus cahaya. Umumnya lebih sepi saat hujan.', tarif: 190000, bukanLengkung: true },
  { id: 'spandek', nama: 'Spandek', ket: 'Lembaran baja berlapis. Kuat dan hemat, tetapi berisik.', tarif: 90000 },
];

export const BATAS = { lebar: [1.5, 6], panjang: [2, 12] };
export const TARIF_LAIN = { cat: 35000, pasang: 60000 };
export const LABEL_HITUNG = 'Contoh perhitungan, bukan penawaran harga';
export const LABEL_TARIF = 'Contoh harga, bukan harga pasar';

export const klamp = (n, [a, b]) => Math.min(b, Math.max(a, n));
export const fmtM = (n) => n.toFixed(1).replace('.', ',');
export const rupiah = (n) => 'Rp\u00a0' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const bulat = (n, k = 5000) => Math.round(n / k) * k;

export const cariModel = (id) => MODEL.find((m) => m.id === id) || MODEL[0];
export const cariWarna = (id) => WARNA.find((w) => w.id === id) || WARNA[0];
export const cariAtap = (id) => ATAP.find((a) => a.id === id) || ATAP[0];

// Tinggi dalam meter: depan (hf), belakang (hb), tinggi tiang (ht), dan tinggi lengkung (rise) bila ada.
export function geometri(model, lebar) {
  if (model === 'lengkung') {
    const rise = Math.min(0.8, Math.max(0.4, lebar * 0.15));
    return { hf: 2.4, hb: 2.4, ht: 2.4, rise, puncak: 2.4 + rise };
  }
  if (model === 'miring') return { hf: 2.4, hb: 3.0, ht: 2.4, rise: 0, puncak: 3.0 };
  return { hf: 2.5, hb: 2.6, ht: 2.5, rise: 0, puncak: 2.6 };
}

export function tiang(panjang) {
  const perSisi = Math.ceil(panjang / 3) + 1;
  return { jumlah: perSisi * 2, perSisi, jarak: panjang / (perSisi - 1) };
}

export function hitung({ model, lebar, panjang, atap }) {
  const luas = lebar * panjang;
  const m = cariModel(model);
  const a = cariAtap(atap);
  const baris = [
    { k: 'Rangka besi dan las', tarif: m.tarif, v: bulat(luas * m.tarif) },
    { k: `Atap ${a.nama}`, tarif: a.tarif, v: bulat(luas * a.tarif) },
    { k: 'Cat dasar dan cat akhir', tarif: TARIF_LAIN.cat, v: bulat(luas * TARIF_LAIN.cat) },
    { k: 'Pemasangan di lokasi', tarif: TARIF_LAIN.pasang, v: bulat(luas * TARIF_LAIN.pasang) },
  ];
  const total = baris.reduce((s, b) => s + b.v, 0);
  return { luas, baris, total, bawah: bulat(total * 0.9, 50000), atas: bulat(total * 1.15, 50000) };
}

export function tinggiTeks(model, lebar) {
  const g = geometri(model, lebar);
  if (model === 'lengkung') return `Tiang ${fmtM(g.ht)} m, puncak lengkung ${fmtM(g.puncak)} m`;
  return `${fmtM(g.hf)} m di depan, ${fmtM(g.hb)} m di belakang`;
}

export function ringkasan({ model, lebar, panjang, warna, atap }) {
  const t = tiang(panjang);
  return [
    ['Model', cariModel(model).nama],
    ['Ukuran', `${fmtM(lebar)} × ${fmtM(panjang)} m (${fmtM(lebar * panjang)} m²)`],
    ['Tinggi', tinggiTeks(model, lebar)],
    ['Tiang', `${t.jumlah} buah, jarak sekitar ${fmtM(t.jarak)} m`],
    ['Rangka', 'Besi hollow (ukuran penampang ditentukan saat survei)'],
    ['Atap', cariAtap(atap).nama],
    ['Warna cat', cariWarna(warna).nama],
  ];
}

export function pesanSurvei(s) {
  const h = hitung(s);
  const baris = ringkasan(s)
    .filter(([k]) => ['Model', 'Ukuran', 'Atap', 'Warna cat'].includes(k))
    .map(([k, v]) => `- ${k}: ${v.replace('m²', 'm2').replace(/ × /g, ' x ')}`);
  return [
    'Halo Gurat Baja, saya mau minta survei ukur untuk kanopi.',
    '',
    'Rancangan dari halaman Rancang Kanopi:',
    ...baris,
    `- Perkiraan contoh: ${rupiah(h.total)} (${LABEL_HITUNG.toLowerCase()})`,
    '',
    'Lokasi saya di: (isi kecamatan atau kelurahan)',
  ].join('\n');
}
export const linkSurvei = (s) => linkWa(pesanSurvei(s));
