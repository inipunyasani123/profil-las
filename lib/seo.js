// Metadata per halaman dan data terstruktur (JSON-LD). Tanpa telepon, tanpa rating atau ulasan.
import { site, layanan } from './data';

export const OG_ALT = 'Gurat Baja, bengkel las di Kediri: gambar garis kanopi lengkung di atas pelat baja gelap';

export function metaHalaman({ path = '', judul, deskripsi, tipe = 'website', tambahan = {} }) {
  const url = `${site.url}${path}`;
  const title = judul ? `${judul} | ${site.nama}` : site.judul;
  const images = [{ url: '/og.jpg', width: 1200, height: 630, alt: OG_ALT }];
  return {
    ...(judul ? { title: judul } : { title: { absolute: site.judul } }),
    description: deskripsi,
    alternates: { canonical: path || '/' },
    openGraph: { type: tipe, locale: 'id_ID', url, siteName: site.nama, title, description: deskripsi, images, ...tambahan },
    twitter: { card: 'summary_large_image', title, description: deskripsi, images: ['/og.jpg'] },
  };
}

export const jsonLdUsaha = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'HomeAndConstructionBusiness',
      '@id': `${site.url}/#usaha`,
      name: site.nama,
      description: site.deskripsi,
      slogan: site.tagline,
      url: site.url,
      image: `${site.url}/og.jpg`,
      logo: `${site.url}/icon.svg`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: site.jalan,
        addressLocality: site.kota,
        addressRegion: site.provinsi,
        addressCountry: 'ID',
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: site.jam.buka.replace('.', ':'),
          closes: site.jam.tutup.replace('.', ':'),
        },
      ],
      areaServed: [
        { '@type': 'City', name: 'Kediri' },
        { '@type': 'AdministrativeArea', name: 'Kabupaten Kediri' },
      ],
      knowsLanguage: 'id-ID',
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Pekerjaan las dan rangka besi',
        itemListElement: layanan.map((l) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: l.nama, description: l.ringkas, areaServed: 'Kediri' },
        })),
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${site.url}/#situs`,
      name: site.nama,
      url: site.url,
      description: site.deskripsi,
      inLanguage: 'id-ID',
      publisher: { '@id': `${site.url}/#usaha` },
    },
  ],
};

export function jsonLdRemah(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.nama,
      item: `${site.url}${it.href === '/' ? '' : it.href}`,
    })),
  };
}

export function jsonLdArtikel(k) {
  const url = `${site.url}/kabar/${k.slug}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#tulisan`,
    headline: k.judulMeta,
    description: k.deskripsi,
    inLanguage: 'id-ID',
    datePublished: k.tanggal,
    dateModified: k.tanggal,
    mainEntityOfPage: url,
    url,
    image: `${site.url}/og.jpg`,
    author: { '@type': 'Organization', '@id': `${site.url}/#usaha`, name: site.nama, url: site.url },
    publisher: { '@type': 'Organization', '@id': `${site.url}/#usaha`, name: site.nama, url: site.url, logo: { '@type': 'ImageObject', url: `${site.url}/icon.svg` } },
  };
}
