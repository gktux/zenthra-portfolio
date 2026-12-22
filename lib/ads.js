/**
 * Google Ads dönüşüm izleme yardımcıları.
 * Hesap: ZENTHRA BİLİŞİM (AW-18446998627)
 */

export const GOOGLE_ADS_ID = 'AW-18446998627';
export const GA4_ID = 'G-1NJ1VPY1BR';

// Program app alan adinda; tanitim ve reklam yalniz bu sitede.
export const APP_URL = 'https://app.zenthrabilisim.com.tr';
export const DENEME_URL = `${APP_URL}/register`;
export const DEPO_WHATSAPP = `https://wa.me/905524906576?text=${encodeURIComponent('Merhaba, Depo Live hakkında bilgi almak istiyorum.')}`;

// 1. Zenthra Bilişim Genel İletişim Formu (/contacts)
export const CONVERSION_GENEL_ILETISIM = `${GOOGLE_ADS_ID}/RViKCPL70JodEOO4m9xE`;

// 2. Depo Live Canlı Demo / İletişim Formu (/projects/depo-live)
export const CONVERSION_DEPO_LIVE_DEMO = `${GOOGLE_ADS_ID}/feznCOz70JodEOO4m9xE`;

// Meta Pixel (Events Manager veri setleri, portfolyo: Zenthra)
export const META_PIXEL_ZENTHRA = '1921259542169845';
export const META_PIXEL_DEPO_LIVE = '3332444480276530';

// Depo Live'i anlatan tum sayfalar (urun, cozum, fiyat).
export const DEPO_SAYFASI = /depo|stok|barkodlu/;

export function metaPixelForPath(pathname = '') {
  return DEPO_SAYFASI.test(pathname) ? META_PIXEL_DEPO_LIVE : META_PIXEL_ZENTHRA;
}

function trackMetaLead(pixelId) {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') return;
  window.fbq('trackSingle', pixelId, 'Lead');
}

/**
 * Genel İletişim Formu (/contacts) başarıyla gönderildiğinde çağrılır.
 */
export function trackGenelIletisimConversion() {
  trackMetaLead(META_PIXEL_ZENTHRA);
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    console.warn('[Google Ads] gtag bulunamadı veya henüz yüklenmedi.');
    return;
  }
  window.gtag('event', 'conversion', {
    send_to: CONVERSION_GENEL_ILETISIM,
    value: 1.0,
    currency: 'TRY'
  });
  trackEvent('generate_lead', { form_adi: 'iletisim' });
}

/**
 * Depo Live Demo / İletişim Formu (/projects/depo-live) başarıyla gönderildiğinde çağrılır.
 */
export function trackDepoLiveDemoConversion() {
  trackMetaLead(META_PIXEL_DEPO_LIVE);
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    console.warn('[Google Ads] gtag bulunamadı veya henüz yüklenmedi.');
    return;
  }
  window.gtag('event', 'conversion', {
    send_to: CONVERSION_DEPO_LIVE_DEMO,
    value: 1.0,
    currency: 'TRY'
  });
  trackEvent('generate_lead', { form_adi: 'depo_demo' });
}

// --- Cerez onayi (Consent Mode v2) ---
export const CONSENT_KEY = 'zenthra-cerez-onayi';

// Kayit: {analiz, reklam, t}. Eski surum duz 'granted'/'denied' yaziyordu.
// <head> ve pixel script'leri React'tan once calisir, bu yuzden ayni okuma duz JS.
export const CONSENT_READ_JS = `var zOnay = { analiz: false, reklam: false };
try {
  var zHam = localStorage.getItem('${CONSENT_KEY}');
  if (zHam === 'granted') zOnay = { analiz: true, reklam: true };
  else if (zHam && zHam.charAt(0) === '{') { var zK = JSON.parse(zHam); zOnay = { analiz: !!zK.analiz, reklam: !!zK.reklam }; }
} catch (e) {}`;

const ALTI_AY = 182 * 24 * 60 * 60 * 1000;

export function readConsent() {
  try {
    const ham = localStorage.getItem(CONSENT_KEY);
    if (ham === 'granted') return { analiz: true, reklam: true, t: Date.now() };
    if (ham?.startsWith('{')) return JSON.parse(ham);
  } catch {}
  return null;
}

// Hepsini reddedene 6 ayda bir yeniden sorulur; kategorisi secilmis kayit kalir.
export function shouldAskConsent() {
  const k = readConsent();
  if (!k) return true;
  return !k.analiz && !k.reklam && Date.now() - (k.t || 0) > ALTI_AY;
}

export function applyConsent({ analiz, reklam }) {
  try { localStorage.setItem(CONSENT_KEY, JSON.stringify({ analiz, reklam, t: Date.now() })); } catch {}
  if (typeof window === 'undefined') return;
  const ads = reklam ? 'granted' : 'denied';
  window.gtag?.('consent', 'update', {
    ad_storage: ads,
    ad_user_data: ads,
    ad_personalization: ads,
    analytics_storage: analiz ? 'granted' : 'denied',
  });
  window.gtag?.('set', 'ads_data_redaction', !reklam);
  window.fbq?.('consent', reklam ? 'grant' : 'revoke');
}

// --- Reklam kaynagi: form kaydina gclid/UTM yazilir (cevrimdisi donusum icin) ---
const ATTRIBUTION_KEY = 'zenthra-reklam-kaynagi';
const ATTRIBUTION_PARAMS = ['gclid', 'gbraid', 'wbraid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term'];

export function captureAttribution() {
  try {
    const url = new URLSearchParams(window.location.search);
    const bulunan = {};
    ATTRIBUTION_PARAMS.forEach(p => { if (url.get(p)) bulunan[p] = url.get(p); });
    if (!Object.keys(bulunan).length) return;
    bulunan.landing_page = window.location.pathname;
    sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(bulunan));
  } catch {}
}

function readAttribution() {
  try { return JSON.parse(sessionStorage.getItem(ATTRIBUTION_KEY)) || {}; } catch { return {}; }
}

/** Formu kaydeder. Yalniz kayit gercekten yazildiysa true doner; donusum ona gore sayilir. */
export async function sendLead(veri) {
  try {
    const res = await fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...veri, sayfa: window.location.pathname, kaynak: readAttribution() }),
    });
    return res.ok && (await res.json()).ok === true;
  } catch {
    return false;
  }
}

/** Reklam kimligini kayit sayfasina tasir; kayit donusumu boylece kampanyaya baglanir. */
export function decorateAppLink(a) {
  try {
    const url = new URL(a.href);
    const kaynak = readAttribution();
    ATTRIBUTION_PARAMS.forEach(p => { if (kaynak[p] && !url.searchParams.has(p)) url.searchParams.set(p, kaynak[p]); });
    a.href = url.toString();
  } catch {}
}

/** Yalniz GA4'e giden davranis olayi. */
export function trackEvent(ad, params = {}) {
  if (typeof window === 'undefined') return;
  window.gtag?.('event', ad, { send_to: GA4_ID, ...params });
}

// Ads'teki ikincil donusum etiketleri.
const ADS_TIKLAMA = { whatsapp: '', phone: '' };

// Ikincil olcum: tiklama gercek lead degildir, Ads'te birincil yapilmamali.
export function trackContactClick(kanal) {
  trackEvent(`${kanal}_click`, { page_path: window.location.pathname });
  const etiket = ADS_TIKLAMA[kanal];
  if (etiket) window.gtag?.('event', 'conversion', { send_to: `${GOOGLE_ADS_ID}/${etiket}` });
  if (typeof window.fbq === 'function') window.fbq('trackSingle', metaPixelForPath(window.location.pathname), 'Contact', { content_name: kanal });
}
