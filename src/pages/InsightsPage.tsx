import { useState } from 'react';

interface InsightCardProps {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

function InsightCard({ title, defaultOpen = false, children }: InsightCardProps) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={`insight-card${open ? ' open' : ''}`}>
      <div className="insight-card-header" onClick={() => setOpen(o => !o)}>
        <span className="insight-card-title">{title}</span>
        <span className="insight-toggle">+</span>
      </div>
      <div className="insight-card-body">{children}</div>
    </div>
  );
}

export default function InsightsPage() {
  return (
    <div className="page">
      <div className="page-header">
        <div className="page-eyebrow">Section 04</div>
        <div className="page-title">Food Security Insights</div>
        <div className="page-desc">Key concepts, dimensions, and context for food security analysis in Algeria.</div>
      </div>

      <div className="insights-sections">
        <InsightCard title="01 — What is Food Security?" defaultOpen>
          <blockquote>"Food security exists when all people, at all times, have physical, social, and economic access to sufficient, safe, and nutritious food that meets their dietary needs and food preferences for an active and healthy life." — World Food Summit, 1996</blockquote>
          <p>Food security is a multidimensional concept measured across four pillars: <strong>availability</strong> (is food physically present?), <strong>access</strong> (can people afford and reach it?), <strong>utilization</strong> (is the body absorbing nutrients properly?), and <strong>stability</strong> (is food security sustained over time?).</p>
          <p>The concept emerged from the 1974 World Food Conference and has evolved significantly — shifting from a supply-focused view to one that encompasses economic access, gender dimensions, environmental sustainability, and dietary quality.</p>
        </InsightCard>

        <InsightCard title="02 — The Four Dimensions">
          <div className="dim-grid-insights">
            {[
              { color: '#00804C', title: 'Availability', desc: 'The physical existence of food in sufficient quantities through domestic agricultural production, imports, and strategic reserves. Algeria monitors cereal production, livestock output, fisheries, and food import volumes.' },
              { color: '#1E488F', title: 'Access', desc: 'The economic and physical ability to obtain adequate food. Includes household purchasing power, proximity to markets, food prices relative to income, and social protection programs (subsidies, transfers).' },
              { color: '#8B9400', title: 'Utilization', desc: 'The body\'s effective use of food — determined by dietary diversity, food preparation, drinking water quality, sanitation, and health status. Poor utilization leads to malnutrition even when food is abundant.' },
              { color: '#74C365', title: 'Stability', desc: 'The continuity of food security over time. Assesses resilience to shocks: price volatility, drought, floods, economic crises, or political instability that can temporarily or permanently undermine the other three dimensions.' },
            ].map(d => (
              <div key={d.title} className="dim-insight-card">
                <div className="dic-header">
                  <div className="dic-dot" style={{ background: d.color }}></div>
                  <span className="dic-title">{d.title}</span>
                </div>
                <div className="dic-desc">{d.desc}</div>
              </div>
            ))}
          </div>
        </InsightCard>

        <InsightCard title="03 — Food Security in Algeria">
          <p>Algeria, with approximately 46 million inhabitants and a semi-arid climate covering most of its territory, presents a unique food security profile. The country is a net food importer — importing between <strong>60–70% of its cereal needs</strong> — making it highly sensitive to international commodity price shocks and supply chain disruptions.</p>
          <p>The government has historically maintained significant food subsidy systems covering bread, semolina, sugar, and edible oil to shield lower-income households from price volatility. These transfers are a key pillar of the Access dimension.</p>
          <p>Agricultural production is concentrated in the northern Tell and High Plateau regions. The Saharan south, while vast, contributes limited food output due to extreme aridity, though it has potential for oasis-based and greenhouse agriculture.</p>
          <div className="alg-stats-grid">
            {[
              { num: '8.3%',  lbl: 'Moderate/Severe Food Insecurity' },
              { num: '67%',   lbl: 'Cereal Import Dependency' },
              { num: '11.7%', lbl: 'Children Under 5 Stunting' },
              { num: '3,200', lbl: 'kcal/capita/day (DES)' },
            ].map(s => (
              <div key={s.lbl} className="alg-stat-card">
                <div className="alg-stat-num">{s.num}</div>
                <div className="alg-stat-lbl">{s.lbl}</div>
              </div>
            ))}
          </div>
        </InsightCard>

        <InsightCard title="04 — Why Food Security Matters for Algeria">
          <p>Food security is both a <strong>social priority</strong> and a <strong>national security concern</strong> for Algeria. Adequate nutrition underpins human capital development, economic productivity, and social stability — all central to Algeria's long-term development goals.</p>
          <p>Algeria's dependence on hydrocarbon revenues creates a dual vulnerability: global food prices and global oil prices are not always correlated, exposing the country's food import capacity to fiscal shocks when both move unfavorably.</p>
          <p>The National Agricultural Development Plan (PNDA) and successive Five-Year Plans have prioritized increasing domestic food production — with investments in irrigation infrastructure, certified seeds, mechanization, cold chain development, and food loss reduction. This data warehouse provides the evidence base to track progress against those goals.</p>
        </InsightCard>

        <InsightCard title="05 — Data Sources & Methodology">
          <p>All indicators in the FSADW are derived from official national statistical sources, international reference databases, and field surveys — processed following methodologies from FAO, WFP, and WHO.</p>
          <p>Key national sources include: <strong>ONS</strong> (National Statistics Office), <strong>MADR</strong> (Ministry of Agriculture), <strong>MSPRH</strong> (Ministry of Health), <strong>ONSA</strong> (National Office of Agricultural Statistics), and <strong>Customs Authority</strong> trade data.</p>
          <p>International sources include FAO FAOSTAT, World Bank WDI, UNICEF MICS surveys, and WFP VAM databases. Where possible, indicators are disaggregated by wilaya, urban/rural area, age group, and gender.</p>
        </InsightCard>
      </div>
    </div>
  );
}