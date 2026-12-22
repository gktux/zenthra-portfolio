import { notFound } from 'next/navigation';
import DepoSayfasi from '@/components/DepoSayfasi';
import { cozumListesi, cozumSayfasiBul } from '@/data/cozumData';

// Kok seviyede dinamik segment: listede olmayan adres 404 vermeli.
export const dynamicParams = false;

export function generateStaticParams() {
  return cozumListesi.map((s) => ({ cozum: s.slug }));
}

export function generateMetadata({ params }) {
  const s = cozumSayfasiBul(params.cozum);
  if (!s) return {};
  const title = `${s.title} | Depo Live`;
  return {
    title,
    description: s.description,
    alternates: { canonical: `/${s.slug}` },
    openGraph: {
      title,
      description: s.description,
      url: `/${s.slug}`,
      siteName: 'Zenthra Bilişim',
      images: [{ url: '/depo-live.png', width: 1200, height: 630, alt: s.gorsel.alt }],
      locale: 'tr_TR',
      type: 'website',
    },
  };
}

export default function CozumSayfasi({ params }) {
  const s = cozumSayfasiBul(params.cozum);
  if (!s) notFound();
  return <DepoSayfasi s={{ ...s, yol: `/${s.slug}` }} />;
}
