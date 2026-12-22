import { notFound } from 'next/navigation';
import ServicePage from '@/components/ServicePage';
import { DepoFiyatSchema, ServiceSchema } from '@/components/StructuredData';
import { depoPlanlariGetir } from '@/lib/depoPlanlari';
import { fiyatSayfalari, fiyatServis } from '@/data/fiyatData';

export const dynamicParams = false;
export const revalidate = 3600;

// Metindeki {0}..{3} yer tutucularini panelden gelen guncel fiyatlarla doldurur.
function fiyatDoldur(deger, fiyatlar) {
  if (typeof deger === 'string') return deger.replace(/\{(\d)\}/g, (_, i) => fiyatlar[i]);
  if (Array.isArray(deger)) return deger.map((d) => fiyatDoldur(d, fiyatlar));
  if (deger && typeof deger === 'object') {
    return Object.fromEntries(Object.entries(deger).map(([k, v]) => [k, fiyatDoldur(v, fiyatlar)]));
  }
  return deger;
}

async function servisGetir(slug) {
  const service = fiyatServis(slug);
  if (!service?.depo) return service;
  const planlar = await depoPlanlariGetir();
  const satirlar = planlar?.length === 4 ? planlar : service.priceTable.satirlar;
  const fiyatlar = satirlar.map((s) => s.fiyat.replace(/^(.+) \/ ay$/, 'aylık $1'));
  const dolu = fiyatDoldur({ ...service, priceTable: { ...service.priceTable, satirlar } }, fiyatlar);
  return { ...dolu, title: dolu.title.replace('aylık', 'Aylık'), lead: dolu.lead };
}

export function generateStaticParams() {
  return Object.keys(fiyatSayfalari).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = await servisGetir(slug);
  if (!service) return {};
  const path = `/fiyatlar/${slug}`;
  return {
    title: service.title,
    description: service.metaDescription,
    keywords: service.keywords,
    alternates: { canonical: path },
    openGraph: {
      title: service.title,
      description: service.metaDescription,
      url: path,
      siteName: 'Zenthra Bilişim',
      locale: 'tr_TR',
      type: 'website',
    },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const service = await servisGetir(slug);
  if (!service) notFound();
  return (
    <>
      <ServiceSchema service={service} />
      {service.depo && <DepoFiyatSchema satirlar={service.priceTable.satirlar} />}
      <ServicePage service={service} />
    </>
  );
}
