type Page = 'home' | 'dashboards' | 'reports' | 'indicators' | 'insights' | 'contact';
 
interface HomePageProps {
  onNavigate: (page: Page) => void;
}
 
const stats = [
  { value: '20+', label: 'Indicators Tracked', desc: 'Across availability, access, utilization & stability dimensions' },
  { value: '48',   label: 'Wilayas Covered',    desc: 'Complete national geographic coverage of Algeria' },
  { value: '10+',  label: 'Years of Data',       desc: 'Historical records from 2013 to 2024' },
  { value: '10+',  label: 'Data Sources',        desc: 'Integrated from MADR, ONS, FAO, UNICEF, World Bank & more' },
  { value: '5',    label: 'Fields',         desc: 'Production, economy, nutrition, health & infrastructure indicators' },
  { value: '100%', label: 'Open to Researchers', desc: 'Free access for academics, analysts and institutional partners' },
];
 
const values = [
  { icon: '▦', label: 'Centralized Platform', desc: 'One warehouse. All sources. Clean, standardized, and always up to date.', page: 'dashboards' as Page },
  { icon: '📊', label: 'Analytical Dashboards', desc: 'Interactive visualizations for 120+ food security indicators across all 48 wilayas.', page: 'dashboards' as Page },
  { icon: '📋', label: 'Decision Support', desc: 'Reports and indicators built for policymakers, researchers, and institutional partners.', page: 'reports' as Page },
  { icon: '🔔', label: 'Early Detection', desc: 'Threshold-based monitoring to detect emerging food insecurity signals before they escalate.', page: 'indicators' as Page },
];
 
const segments = [
  { icon: '🏛️', label: 'Government Institutions', desc: 'Ministries and public agencies needing reliable data for policy and reporting.' },
  { icon: '🔬', label: 'Research Centers', desc: 'Academic institutions studying food systems, nutrition, and agricultural economics.' },
  { icon: '🌾', label: 'Agri-food Companies', desc: 'Private sector actors requiring market intelligence and supply chain visibility.' },
];
 
const partners = ['MADR', 'ONS', 'FAO', 'World Bank', 'UNICEF', 'WFP', 'ONSA', 'MSPRH'];
 
export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div style={{ fontFamily: 'var(--sans)' }}>
 
      {/* ── HERO ── */}
      <section style={{
        background: 'linear-gradient(135deg, var(--green-dim) 0%, #003d24 100%)',
        padding: '64px 48px',
        borderRadius: '0 0 24px 24px',
        marginBottom: '40px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: 0, right: 0, width: '40%', height: '100%', background: 'rgba(219,230,76,0.04)', borderLeft: '1px solid rgba(219,230,76,0.1)' }} />
        <div style={{ fontFamily: 'var(--mono)', fontSize: '10px', color: 'var(--green-lime)', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '18px' }}>
          University Research Project · Algeria · 2024
        </div>
        <h1 style={{ fontSize: '38px', fontWeight: 800, color: '#fff', lineHeight: 1.15, marginBottom: '20px', maxWidth: '640px' }}>
          Algeria's First Centralized<br />
          <span style={{ color: 'var(--green-lime)' }}>Food Security Data Warehouse</span>
        </h1>
        <p style={{ fontSize: '15px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.75, maxWidth: '560px', marginBottom: '36px' }}>
          FSADW aggregates fragmented food security data from 10+ national and international sources into a single,
          standardized platform — enabling faster research, smarter policy, and early crisis detection across all 48 wilayas.
        </p>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <button onClick={() => onNavigate('dashboards')} style={{
            background: 'var(--green-lime)', color: '#001F3F', border: 'none',
            padding: '12px 28px', borderRadius: '10px', fontWeight: 700, fontSize: '13px',
            cursor: 'pointer', fontFamily: 'var(--sans)',
          }}>Explore the Platform →</button>
          <button onClick={() => onNavigate('contact')} style={{
            background: 'transparent', color: '#fff',
            border: '1.5px solid rgba(255,255,255,0.3)',
            padding: '12px 28px', borderRadius: '10px', fontWeight: 600, fontSize: '13px',
            cursor: 'pointer', fontFamily: 'var(--sans)',
          }}>Request Access</button>
        </div>
      </section>
 
      {/* ── STATS ── */}
<section style={{ padding: '0 4px', marginBottom: '40px' }}>
  <div style={{ fontFamily: 'var(--mono)', fontSize: '10px', color: 'var(--green)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '8px' }}>By the Numbers</div>
  <h2 style={{ fontSize: '22px', fontWeight: 700, color: 'var(--navy)', marginBottom: '24px' }}>What's Inside the Warehouse</h2>
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px' }}>
    {stats.map(s => (
      <div key={s.label} style={{
        background: '#fff', border: '1px solid var(--border)', borderRadius: '12px',
        padding: '24px 22px', boxShadow: '0 1px 4px rgba(0,31,63,0.05)',
        borderTop: '3px solid var(--green)',
      }}>
        <div style={{ fontSize: '32px', fontWeight: 800, color: 'var(--green)', fontFamily: 'var(--sans)', lineHeight: 1, marginBottom: '8px' }}>{s.value}</div>
        <div style={{ fontWeight: 700, color: 'var(--navy)', fontSize: '14px', marginBottom: '6px' }}>{s.label}</div>
        <div style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.6 }}>{s.desc}</div>
      </div>
    ))}
  </div>
</section>
 
      {/* ── OUR SOLUTION ── */}
      <section style={{ padding: '0 4px', marginBottom: '40px' }}>
        <div style={{ fontFamily: 'var(--mono)', fontSize: '10px', color: 'var(--green)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '8px' }}>Our Solution</div>
        <h2 style={{ fontSize: '22px', fontWeight: 700, color: 'var(--navy)', marginBottom: '6px' }}>What We Provide</h2>
        <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', marginBottom: '24px', maxWidth: '580px', lineHeight: 1.65 }}>
          A fully integrated data warehouse with clean dashboards, standardized indicators, and decision-support tools — built specifically for Algeria's food security landscape.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '14px' }}>
          {values.map(v => (
            <div key={v.label} onClick={() => onNavigate(v.page)} style={{
              background: '#fff', border: '1px solid var(--border)', borderRadius: '12px',
              padding: '22px', cursor: 'pointer',
              boxShadow: '0 1px 4px rgba(0,31,63,0.05)',
              transition: 'box-shadow 0.2s, transform 0.15s',
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = '0 6px 20px rgba(0,31,63,0.1)'; (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = '0 1px 4px rgba(0,31,63,0.05)'; (e.currentTarget as HTMLDivElement).style.transform = 'none'; }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <div style={{ background: 'var(--green-subtle)', borderRadius: '8px', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', color: 'var(--green)' }}>{v.icon}</div>
                <div style={{ fontWeight: 700, color: 'var(--navy)', fontSize: '14px' }}>{v.label}</div>
                <div style={{ marginLeft: 'auto', color: 'var(--green)', fontSize: '14px', fontWeight: 700 }}>→</div>
              </div>
              <div style={{ fontSize: '12.5px', color: 'var(--text-muted)', lineHeight: 1.65 }}>{v.desc}</div>
            </div>
          ))}
        </div>
      </section>
 
      {/* ── WHO IT'S FOR ── */}
      <section style={{ padding: '0 4px', marginBottom: '40px' }}>
        <div style={{ fontFamily: 'var(--mono)', fontSize: '10px', color: 'var(--green)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '8px' }}>Audience</div>
        <h2 style={{ fontSize: '22px', fontWeight: 700, color: 'var(--navy)', marginBottom: '24px' }}>Who It's Built For</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px' }}>
          {segments.map(s => (
            <div key={s.label} style={{
              background: 'var(--surface2)', border: '1px solid var(--border)',
              borderRadius: '12px', padding: '22px',
            }}>
              <div style={{ fontSize: '24px', marginBottom: '12px' }}>{s.icon}</div>
              <div style={{ fontWeight: 700, color: 'var(--navy)', fontSize: '14px', marginBottom: '8px' }}>{s.label}</div>
              <div style={{ fontSize: '12.5px', color: 'var(--text-muted)', lineHeight: 1.65 }}>{s.desc}</div>
            </div>
          ))}
        </div>
      </section>
 
      {/* ── PARTNERS ── */}
      <section style={{ padding: '0 4px', marginBottom: '40px' }}>
        <div style={{ fontFamily: 'var(--mono)', fontSize: '10px', color: 'var(--green)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '8px' }}>Data Partners</div>
        <h2 style={{ fontSize: '22px', fontWeight: 700, color: 'var(--navy)', marginBottom: '20px' }}>Our Data Sources</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          {partners.map(p => (
            <div key={p} style={{
              fontFamily: 'var(--mono)', fontSize: '11px', fontWeight: 500,
              background: '#fff', border: '1px solid var(--border)',
              padding: '8px 18px', borderRadius: '20px', color: 'var(--text-muted)',
              boxShadow: '0 1px 3px rgba(0,31,63,0.05)',
            }}>{p}</div>
          ))}
        </div>
      </section>
 
      {/* ── CTA ── */}
      <section style={{
        background: 'var(--green-subtle)', border: '1px solid rgba(0,128,76,0.15)',
        borderRadius: '16px', padding: '36px 40px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexWrap: 'wrap', gap: '20px', marginBottom: '8px',
      }}>
        <div>
          <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--navy)', marginBottom: '6px' }}>Ready to explore the data?</div>
          <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Access dashboards, download reports, or reach out to collaborate.</div>
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button onClick={() => onNavigate('dashboards')} style={{
            background: 'var(--green)', color: '#fff', border: 'none',
            padding: '11px 24px', borderRadius: '10px', fontWeight: 700,
            fontSize: '13px', cursor: 'pointer', fontFamily: 'var(--sans)',
          }}>Open Dashboards →</button>
          <button onClick={() => onNavigate('contact')} style={{
            background: '#fff', color: 'var(--green)',
            border: '1.5px solid var(--green)',
            padding: '11px 24px', borderRadius: '10px', fontWeight: 600,
            fontSize: '13px', cursor: 'pointer', fontFamily: 'var(--sans)',
          }}>Contact Us</button>
        </div>
      </section>
 
    </div>
  );
}