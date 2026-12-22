import { NextResponse } from 'next/server';
import { ilAdi } from '@/data/iller';

// Form kayitlari Google Sheets'e buradan yazilir. Tarayicidan dogrudan gonderimde
// hata yutuluyor, talep kaybolsa bile ziyaretciye "alindi" deniyordu. Donusum
// yalniz bu uc { ok: true } dondugunde sayilir.
const BASE = 'https://script.google.com/macros/s';
const WEBHOOK = {
  depo: `${BASE}/AKfycbwcnVycJgdY5JIEB_vtCYa-JFifDpqZ7OwmyPpWSmDf-o6mY7JAu4s-0VeWQOAqZ-4j/exec`,
  iletisim: `${BASE}/AKfycbxww9AQplejwu3YxZn6U62cBjPJ8FAkFQaNwR4g2Zg8CuCrZPqlLz1hth71A0QLjzQrNQ/exec`,
};
const KAYNAK_ALANLARI = ['gclid', 'gbraid', 'wbraid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'landing_page'];

// Basta = + - @ olan hucre Sheets'te formul olarak calisir.
const temiz = (v, sinir = 200) => {
  const s = String(v ?? '').trim().slice(0, sinir);
  return /^[=+\-@]/.test(s) ? `'${s}` : s;
};

export async function POST(request) {
  let g;
  try {
    g = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const url = Object.hasOwn(WEBHOOK, g?.form) ? WEBHOOK[g.form] : null;
  const telefonGecerli = String(g?.phone || '').replace(/\D/g, '').length >= 10;
  const epostaGecerli = /^\S+@\S+\.\S+$/.test(String(g?.email || '').trim());
  if (!url || !temiz(g.fullName) || !g.kvkk || (g.form === 'depo' ? !telefonGecerli : !epostaGecerli)) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  // Gizli alan: insan gormez, yalniz bot doldurur.
  if (g.website) return NextResponse.json({ ok: false }, { status: 400 });

  const h = request.headers;
  let sehir = '';
  try { sehir = decodeURIComponent(h.get('x-vercel-ip-city') || ''); } catch {}
  const il = ilAdi(h.get('x-vercel-ip-country') || '', h.get('x-vercel-ip-country-region') || '', sehir);

  const kaynak = {};
  KAYNAK_ALANLARI.forEach((k) => { if (g.kaynak?.[k]) kaynak[k] = temiz(g.kaynak[k]); });

  // Apps Script yeni sutunlari okumuyorsa bilgi kaybolmasin diye ozet "product"a da yazilir.
  const ozet = [
    g.form === 'depo' ? 'Zenthra Bilişim Depo Live' : `Genel İletişim Formu / Mesaj: ${temiz(g.message, 2000)}`,
    il && `il=${il}`,
    g.sayfa && `sayfa=${temiz(g.sayfa)}`,
    ...Object.entries(kaynak).map(([k, v]) => `${k}=${v}`),
  ].filter(Boolean).join(' | ');

  const kayit = new URLSearchParams({
    fullName: temiz(g.fullName),
    businessType: temiz(g.businessType) || (g.form === 'depo' ? 'Belirtilmedi' : 'İletişim Formu'),
    phone: temiz(g.phone, 30),
    email: temiz(g.email),
    product: ozet,
    kvkkConsent: 'Evet (Kabul Edildi)',
    commercialConsent: g.commercial ? 'Evet (İzin Verildi)' : 'Hayır',
    marketingConsent: g.marketing ? 'Evet (İzin Verildi)' : 'Hayır',
    timestamp: new Date().toLocaleString('tr-TR', { timeZone: 'Europe/Istanbul' }),
    il,
    ...kaynak,
  });

  try {
    const res = await fetch(url, { method: 'POST', body: kayit, signal: AbortSignal.timeout(20000) });
    const govde = await res.text();
    // Apps Script hatayi da 200 ile, "Hata"/"Error" baslikli HTML olarak dondurur.
    if (!res.ok || /<title>\s*(Hata|Error)/i.test(govde) || /"(result|status)"\s*:\s*"error"/i.test(govde)) {
      console.error('[lead] kayit reddedildi', res.status, govde.slice(0, 200));
      return NextResponse.json({ ok: false }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[lead] kayit yazilamadi', err?.name);
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}
