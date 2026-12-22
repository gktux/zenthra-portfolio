import { APP_URL } from '@/lib/ads';

const fmt = (v) => new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 0 }).format(Number(v));

/**
 * Depo Live paketleri program panelinden okunur, burada elle yazilmaz.
 * Panel ulasilamazsa null doner ve data/fiyatData.js'teki yedek tablo kalir.
 */
export async function depoPlanlariGetir() {
  try {
    const res = await fetch(`${APP_URL}/api/v2/billing/plans`, { next: { revalidate: 600 }, signal: AbortSignal.timeout(8000) });
    if (!res.ok) return null;
    const { data } = await res.json();
    if (!Array.isArray(data) || !data.length) return null;
    return data.map((p) => ({
      paket: p.name,
      kimin: p.description || '',
      kapsam: p.features.join(', '),
      fiyat: `${fmt(p.priceMonthly)} TL / ay`,
      tutar: Number(p.priceMonthly),
    }));
  } catch {
    return null;
  }
}

// Istemci bilesenlerinde gosterilen sabit baslangic fiyati. Panelde Baslangic
// paketinin fiyati degisirse burasi ve data/fiyatData.js yedekleri de guncellenir.
export const DEPO_BASLANGIC_FIYATI = '990 TL';
