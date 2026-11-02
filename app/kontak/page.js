import FormKontak from '@/components/FormKontak';
import KepalaHalaman from '@/components/Halaman';
import PetaContoh from '@/components/PetaContoh';
import { site } from '@/lib/data';
import { metaHalaman } from '@/lib/seo';

export const metadata = metaHalaman({
  path: '/kontak',
  judul: 'Kontak dan Alamat Bengkel Las',
  deskripsi: 'Kirim ukuran dan foto tempatmu lewat WhatsApp untuk minta survei ukur kanopi, pagar, tangga, atau teralis. Ada alamat contoh dan jam kerja Gurat Baja.',
});

export default function Kontak() {
  return (
    <>
      <KepalaHalaman
        remah={[{ nama: 'Beranda', href: '/' }, { nama: 'Kontak', href: '/kontak' }]}
        kicker="Kontak"
        judul="Kirim ukuran dan fotonya"
        lead="Isi formulir ini, lalu kirim lewat WhatsApp. Kami balas pada jam kerja dan menjadwalkan survei ukur ke tempatmu."
      />
      <section aria-label="Formulir dan alamat" className="bungkus">
        <div className="grid grid-cols-12 gap-1.5">
          <div className="petak petak-gelap col-span-12 p-6 md:p-10 lg:col-span-7">
            <h2 className="judul text-[2.4rem]">Pesan WhatsApp</h2>
            <div className="mt-6">
              <FormKontak />
            </div>
          </div>

          <div className="col-span-12 grid content-start gap-1.5 lg:col-span-5">
            <div className="petak petak-tinggi bordes p-6 md:p-8">
              <h2 className="judul text-[2.2rem]">Bengkel</h2>
              <address className="mt-4 text-lg not-italic text-kertas">
                {site.jalan}
                <br />
                {site.kota}, {site.provinsi}
              </address>
              <p className="label mt-4 text-baja-400">Alamat ini rekaan untuk contoh.</p>
            </div>
            <div className="petak petak-gelap p-6 md:p-8">
              <h2 className="judul text-[2.2rem]">Jam kerja</h2>
              <dl className="mt-4">
                <div className="flex flex-wrap justify-between gap-x-4 gap-y-1 border-b border-arang-600 py-2.5">
                  <dt>{site.jam.hari}</dt>
                  <dd className="mono text-kertas">{site.jam.buka} sampai {site.jam.tutup} {site.jam.zona}</dd>
                </div>
                <div className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-2.5">
                  <dt>Minggu dan hari libur</dt>
                  <dd className="mono text-kertas">Tutup</dd>
                </div>
              </dl>
              <p className="mt-3 text-baja-300">Wilayah kerja: {site.wilayah}.</p>
            </div>
            <div className="petak petak-gelap p-3 md:p-4">
              <PetaContoh />
              <p className="label mt-2 px-1 text-baja-400">Peta ilustrasi, bukan peta sungguhan.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
