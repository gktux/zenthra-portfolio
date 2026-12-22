import { depoIlListesi } from '@/data/depoIller';

/** Il bazli depo programi sayfalarina ic baglanti. */
export default function DepoIlLinkleri({ haric }) {
  return (
    <section style={{ background: '#fff', padding: '8px 0 56px' }}>
      <div className="container">
        <h2 style={{ fontSize: '1.3rem', marginBottom: '16px', fontFamily: 'var(--font-display)' }}>İllere göre depo programı</h2>
        <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '10px 22px', listStyle: 'none', padding: 0, margin: 0 }}>
          {depoIlListesi.filter((i) => `/depo-programi/${i.slug}` !== haric).map((i) => (
            <li key={i.slug}>
              <a href={`/depo-programi/${i.slug}`} style={{ color: '#6e6e73', textDecoration: 'none', fontFamily: 'var(--font-body)' }}>{i.ad} depo programı</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
