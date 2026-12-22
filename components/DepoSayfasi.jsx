import { Check } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import DepoDemoForm from '@/components/DepoDemoForm';
import DepoKurulumSecenekleri from '@/components/DepoKurulumSecenekleri';
import DepoIlLinkleri from '@/components/DepoIlLinkleri';
import DepoLiveCozumLinkleri from '@/components/DepoLiveCozumLinkleri';
import { BreadcrumbSchema, FaqSchema } from '@/components/StructuredData';
import { DEPO_WHATSAPP, DENEME_URL } from '@/lib/ads';
import { depoPlanlariGetir } from '@/lib/depoPlanlari';

const BASE = 'https://www.zenthrabilisim.com';

const metin = { color: '#3a3a3c', fontSize: '1.05rem', lineHeight: 1.8, marginBottom: '14px', fontFamily: 'var(--font-body)' };
const buton = { display: 'inline-flex', alignItems: 'center', padding: '16px 30px', borderRadius: '100px', textDecoration: 'none', fontWeight: 600, fontFamily: 'var(--font-body)' };

/** Cozum ve il sayfalarinin ortak govdesi. `s.yol` sayfanin kendi adresidir. */
export default async function DepoSayfasi({ s }) {
  const planlar = await depoPlanlariGetir();
  const enUcuz = planlar && planlar.reduce((a, b) => (b.tutar < a.tutar ? b : a));
  return (
    <main style={{ minHeight: '100vh', background: '#fff', color: '#1d1d1f' }}>
      <FaqSchema items={s.sss} />
      <BreadcrumbSchema
        items={[
          { name: 'Ana Sayfa', url: BASE },
          { name: 'Depo Programı', url: `${BASE}/projects/depo-live` },
          { name: s.ad, url: `${BASE}${s.yol}` },
        ]}
      />
      <Navbar />

      <section className="section-padding" style={{ paddingTop: '160px' }}>
        <div className="container">
          <nav aria-label="breadcrumb" style={{ fontSize: '0.9rem', color: '#6e6e73', marginBottom: '24px' }}>
            <a href="/" style={{ color: 'inherit', textDecoration: 'none' }}>Ana Sayfa</a>
            <span style={{ margin: '0 8px' }}>/</span>
            <a href="/projects/depo-live" style={{ color: 'inherit', textDecoration: 'none' }}>Depo Programı</a>
            <span style={{ margin: '0 8px' }}>/</span>
            <span>{s.ad}</span>
          </nav>
          <h1 style={{ fontSize: 'clamp(2.1rem, 5vw, 3.4rem)', lineHeight: 1.1, maxWidth: '900px', marginBottom: '22px', fontFamily: 'var(--font-display)' }}>
            {s.h1}
          </h1>
          <p style={{ color: '#6e6e73', fontSize: '1.15rem', lineHeight: 1.7, maxWidth: '760px', fontFamily: 'var(--font-body)' }}>{s.ozet}</p>

          <div style={{ marginTop: '32px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <a href={s.onPremise ? '#demo' : DENEME_URL} style={{ ...buton, background: '#0071e3', color: '#fff' }}>{s.onPremise ? 'Teklif İsteyin' : '14 Gün Ücretsiz Deneyin'}</a>
            <a href={s.onPremise ? DENEME_URL : '#demo'} style={{ ...buton, background: '#1d1d1f', color: '#fff' }}>{s.onPremise ? 'Bulutta Ücretsiz Deneyin' : 'Canlı Demo İsteyin'}</a>
            <a href={DEPO_WHATSAPP} target="_blank" rel="noopener noreferrer" style={{ ...buton, border: '1px solid rgba(0,0,0,0.15)', color: '#000' }}>WhatsApp’tan Yazın</a>
            <a href="tel:+905319466384" style={{ ...buton, border: '1px solid rgba(0,0,0,0.15)', color: '#000' }}>0531 946 63 84</a>
          </div>
          {enUcuz && (
            <p style={{ margin: '24px 0 0', fontSize: '1.05rem', color: '#1d1d1f', fontFamily: 'var(--font-body)' }}>
              {s.onPremise && 'Kendi sunucunuza kurulum teklifle fiyatlandırılır. Bulut sürüm '}<strong>{enUcuz.fiyat.replace(' / ay', '')}</strong> + KDV aylık ücretle başlar.{' '}
              <a href="/fiyatlar/depo-programi-fiyatlari" style={{ textDecoration: 'underline' }}>Tüm paketler</a>
            </p>
          )}
          <ul style={{ display: 'flex', gap: '8px 24px', flexWrap: 'wrap', listStyle: 'none', padding: 0, margin: '22px 0 0', color: '#6e6e73', fontSize: '0.95rem' }}>
            {(s.onPremise ? ['Veri kendi sunucunuzda', 'Teklif ücretsiz', 'Telefon el terminali olur'] : ['Kredi kartı istenmez', 'Bulutta kurulum ücreti yok', 'Telefon el terminali olur', 'Bulutta ya da kendi sunucunuzda']).map((m) => (
              <li key={m} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}><Check size={16} color="#1d1d1f" /> {m}</li>
            ))}
          </ul>

          <img
            src={s.gorsel.src}
            alt={s.gorsel.alt}
            width={1920}
            height={889}
            decoding="async"
            style={{ display: 'block', width: '100%', height: 'auto', marginTop: '48px', borderRadius: '20px', border: '1px solid rgba(0,0,0,0.08)' }}
          />
        </div>
      </section>

      <article className="container" style={{ maxWidth: '860px', paddingBottom: '40px' }}>
        {s.bolumler.map((b) => (
          <section key={b.baslik} style={{ marginBottom: '48px' }}>
            <h2 style={{ fontSize: '1.9rem', marginBottom: '16px', fontFamily: 'var(--font-display)' }}>{b.baslik}</h2>
            {b.paragraflar.map((p) => <p key={p} style={metin}>{p}</p>)}
            {b.maddeler && (
              <ul style={{ paddingLeft: '20px', color: '#3a3a3c', lineHeight: 1.8, fontFamily: 'var(--font-body)' }}>
                {b.maddeler.map((m) => <li key={m} style={{ marginBottom: '6px' }}>{m}</li>)}
              </ul>
            )}
          </section>
        ))}

        <h2 style={{ fontSize: '1.9rem', marginBottom: '12px', fontFamily: 'var(--font-display)' }}>Sık sorulanlar</h2>
        {s.sss.map((f) => (
          <details key={f.q} style={{ borderBottom: '1px solid rgba(0,0,0,0.1)', padding: '20px 0' }}>
            <summary style={{ cursor: 'pointer', fontWeight: 600, fontSize: '1.08rem' }}>{f.q}</summary>
            <p style={{ ...metin, margin: '12px 0 0' }}>{f.a}</p>
          </details>
        ))}

        <p style={{ ...metin, marginTop: '32px' }}>
          <a href="/fiyatlar/depo-programi-fiyatlari" style={{ textDecoration: 'underline' }}>Depo programı fiyatları</a>
          {s.rehber && <> · <a href={s.rehber.url} style={{ textDecoration: 'underline' }}>{s.rehber.baslik}</a></>}
        </p>
      </article>

      {!s.onPremise && <DepoKurulumSecenekleri />}
      <DepoDemoForm />
      <DepoLiveCozumLinkleri haric={s.yol} baslik="Diğer depo çözümleri" />
      <DepoIlLinkleri haric={s.yol} />
      <Footer />
    </main>
  );
}
