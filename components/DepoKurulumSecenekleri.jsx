const kart = { display: 'flex', flexDirection: 'column', padding: '32px', borderRadius: '20px', border: '1px solid #e5e5ea', background: '#fff' };
const metin = { color: '#3a3a3c', lineHeight: 1.7, margin: '0 0 22px', fontFamily: 'var(--font-body)' };
const buton = { marginTop: 'auto', alignSelf: 'flex-start', padding: '13px 24px', borderRadius: '100px', textDecoration: 'none', fontWeight: 600, fontFamily: 'var(--font-body)' };

const SECENEKLER = [
  {
    baslik: 'Bulut (online)',
    metin: 'Sunucu, güncelleme ve gecelik yedek bizde. Hesabınızı açar, aynı gün başlarsınız. Aylık abonelikle kullanılır, 14 gün ücretsiz denenir.',
    yol: '/fiyatlar/depo-programi-fiyatlari',
    dugme: 'Bulut paketlerini görün',
    renk: { background: '#0071e3', color: '#fff' },
  },
  {
    baslik: 'Kendi sunucunuz (on-premise)',
    metin: 'Aynı program kendi sunucunuza kurulur, veriniz şirketinizde kalır. Kullanıcı sayısı, sunucu ve destek kapsamına göre size özel teklif hazırlarız.',
    yol: '/on-premise-depo-programi',
    dugme: 'On-premise kurulum',
    renk: { background: '#1d1d1f', color: '#fff' },
  },
];

/** Bulut ve kendi sunucusuna kurulum secenekleri; depo sayfalarinin hepsinde gosterilir. */
export default function DepoKurulumSecenekleri() {
  return (
    <section id="kurulum" className="section-padding" style={{ background: '#fbfbfd', borderTop: '1px solid rgba(0,0,0,0.06)', paddingTop: '64px', paddingBottom: '64px' }}>
      <div className="container">
        <h2 style={{ fontSize: 'clamp(1.7rem, 3.4vw, 2.3rem)', marginBottom: '28px', fontFamily: 'var(--font-display)' }}>
          Bulutta ya da kendi sunucunuzda
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
          {SECENEKLER.map((o) => (
            <div key={o.yol} style={kart}>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '12px', fontFamily: 'var(--font-display)' }}>{o.baslik}</h3>
              <p style={metin}>{o.metin}</p>
              <a href={o.yol} style={{ ...buton, ...o.renk }}>{o.dugme}</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
