import { site } from '@/lib/data';
import { kabar } from '@/lib/kabar';

export default function sitemap() {
  const diperbarui = new Date(`${site.diperbarui}T00:00:00Z`);
  const halaman = [
    { path: '', prioritas: 1, ubah: 'monthly' },
    { path: '/profil', prioritas: 0.6, ubah: 'yearly' },
    { path: '/layanan', prioritas: 0.9, ubah: 'monthly' },
    { path: '/rancang-kanopi', prioritas: 0.8, ubah: 'monthly' },
    { path: '/kabar', prioritas: 0.7, ubah: 'monthly' },
    { path: '/kontak', prioritas: 0.7, ubah: 'yearly' },
  ].map((h) => ({ url: `${site.url}${h.path}`, lastModified: diperbarui, changeFrequency: h.ubah, priority: h.prioritas }));
  const tulisan = kabar.map((k) => ({
    url: `${site.url}/kabar/${k.slug}`,
    lastModified: new Date(`${k.tanggal}T00:00:00Z`),
    changeFrequency: 'yearly',
    priority: 0.6,
  }));
  return [...halaman, ...tulisan];
}
