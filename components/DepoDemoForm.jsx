'use client';

import { useRef, useState } from 'react';
import { Check } from 'lucide-react';
import KvkkCheckboxes from '@/components/KvkkCheckboxes';
import { DEPO_WHATSAPP, sendLead, trackDepoLiveDemoConversion, trackEvent } from '@/lib/ads';

const alan = { width: '100%', padding: '14px 16px', borderRadius: '12px', border: '1px solid #d2d2d7', background: '#fff', color: '#1d1d1f', fontSize: '1rem', fontFamily: 'var(--font-body)' };
const etiket = { display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '6px', color: '#1d1d1f' };

export default function DepoDemoForm() {
  const [form, setForm] = useState({ fullName: '', phone: '', email: '', businessType: '', website: '' });
  const [kvkk, setKvkk] = useState(false);
  const [commercial, setCommercial] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [durum, setDurum] = useState('bos'); // bos | gonderiliyor | tamam | hata
  const basladi = useRef(false);

  const yaz = (k) => (e) => {
    if (!basladi.current) {
      basladi.current = true;
      trackEvent('demo_form_basladi');
    }
    setForm({ ...form, [k]: e.target.value });
  };

  const gonder = async (e) => {
    e.preventDefault();
    if (durum === 'gonderiliyor') return;
    setDurum('gonderiliyor');
    const ok = await sendLead({ form: 'depo', ...form, kvkk, commercial, marketing });
    if (ok) trackDepoLiveDemoConversion();
    setDurum(ok ? 'tamam' : 'hata');
  };

  return (
    <section id="demo" className="section-padding" style={{ background: '#fbfbfd', borderTop: '1px solid rgba(0,0,0,0.06)' }}>
      <div className="container" style={{ maxWidth: '760px' }}>
        <h2 style={{ fontSize: 'clamp(1.7rem, 3.4vw, 2.3rem)', marginBottom: '10px', fontFamily: 'var(--font-display)' }}>
          Deponuz için demo veya teklif isteyin
        </h2>
        <p style={{ color: '#6e6e73', lineHeight: 1.7, marginBottom: '28px', fontFamily: 'var(--font-body)' }}>
          Numaranızı bırakın, sizi arayalım. Depo Live’ı kendi süreciniz üzerinden gösterir, isterseniz teklif hazırlarız. Ücretsizdir.
        </p>

        {durum === 'tamam' ? (
          <div role="status" style={{ padding: '32px', borderRadius: '16px', background: '#fff', border: '1px solid #e5e5ea' }}>
            <Check size={26} />
            <p style={{ marginTop: '10px', fontWeight: 600, fontSize: '1.1rem' }}>Talebiniz bize ulaştı.</p>
            <p style={{ color: '#6e6e73', marginTop: '6px' }}>Bıraktığınız numaradan sizi arayacağız.</p>
          </div>
        ) : (
          <form onSubmit={gonder} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '18px' }}>
            <div>
              <label htmlFor="demo-ad" style={etiket}>Ad Soyad</label>
              <input id="demo-ad" style={alan} required autoComplete="name" value={form.fullName} onChange={yaz('fullName')} />
            </div>
            <div>
              <label htmlFor="demo-tel" style={etiket}>Telefon</label>
              <input id="demo-tel" style={alan} type="tel" required autoComplete="tel" pattern="[0-9+\s\(\)\-]{10,20}" title="Örnek: 0555 555 55 55" value={form.phone} onChange={yaz('phone')} />
            </div>
            <div>
              <label htmlFor="demo-eposta" style={etiket}>E-posta (isteğe bağlı)</label>
              <input id="demo-eposta" style={alan} type="email" autoComplete="email" value={form.email} onChange={yaz('email')} />
            </div>
            <div>
              <label htmlFor="demo-kurulum" style={etiket}>Kurulum tercihi (isteğe bağlı)</label>
              <select id="demo-kurulum" style={alan} value={form.businessType} onChange={yaz('businessType')}>
                <option value="">Kararsızım</option>
                <option value="Kurulum: Bulut (online)">Bulut (online)</option>
                <option value="Kurulum: Kendi sunucusu (on-premise)">Kendi sunucumuz (on-premise)</option>
              </select>
            </div>
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} style={{ position: 'absolute', left: '-9999px' }} />
            <KvkkCheckboxes
              kvkkAccepted={kvkk} setKvkkAccepted={setKvkk}
              commercialConsent={commercial} setCommercialConsent={setCommercial}
              marketingConsent={marketing} setMarketingConsent={setMarketing}
              theme="light"
            />
            {durum === 'hata' && (
              <p role="alert" style={{ gridColumn: '1 / -1', color: '#b42318' }}>
                Talebiniz gönderilemedi. Tekrar deneyin ya da{' '}
                <a href={DEPO_WHATSAPP} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline' }}>WhatsApp’tan yazın</a>.
              </p>
            )}
            <button type="submit" disabled={durum === 'gonderiliyor'} style={{ gridColumn: '1 / -1', padding: '16px', borderRadius: '100px', border: 0, background: '#0071e3', color: '#fff', fontSize: '1.05rem', fontWeight: 600, cursor: 'pointer', opacity: durum === 'gonderiliyor' ? 0.7 : 1 }}>
              {durum === 'gonderiliyor' ? 'Gönderiliyor…' : 'Talebimi Gönder'}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
