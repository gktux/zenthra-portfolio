import { notFound } from 'next/navigation';
import DepoSayfasi from '@/components/DepoSayfasi';
import { ServiceAreaSchema } from '@/components/StructuredData';
import { depoIlListesi, depoIlSayfasi } from '@/data/depoIller';

export const dynamicParams = false;

export function generateStaticParams() {
  return depoIlListesi.map((i) => ({ il: i.slug }));
}

export function generateMetadata({ params }) {
  const s = depoIlSayfasi(params.il);
  if (!s) return {};
  const title = `${s.title} | Depo Live`;
  return {
    title,
    description: s.description,
    alternates: { canonical: s.yol },
    openGraph: {
      title,
      description: s.description,
      url: s.yol,
      siteName: 'Zenthra Bilişim',
      images: [{ url: '/depo-live.png', width: 1200, height: 630, alt: s.gorsel.alt }],
      locale: 'tr_TR',
      type: 'website',
    },
  };
}

export default function DepoIlSayfasi({ params }) {
  const s = depoIlSayfasi(params.il);
  if (!s) notFound();
  return (
    <>
      <ServiceAreaSchema ad={s.ad} aciklama={s.description} yol={s.yol} il={s.il} />
      <DepoSayfasi s={s} />
    </>
  );
}
