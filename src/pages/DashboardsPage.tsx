const dashboards = [
    {
      featured: true,
      category: '★ Featured · National',
      title: 'National Food Security Overview',
      desc: '360° view of Algeria\'s food security landscape. Monitor all four dimensions simultaneously with wilaya-level granularity and temporal trends.',
      bars: [
        { h: '40%', hi: false }, { h: '60%', hi: false }, { h: '75%', hi: false },
        { h: '50%', hi: false }, { h: '88%', hi: true  }, { h: '65%', hi: false },
        { h: '92%', hi: true  }, { h: '78%', hi: false },
      ],
      tags: ['48 Wilayas', '2008–2024', 'Quarterly', '4 Dimensions'],
    },
    {
      featured: false,
      category: 'Supply · Availability',
      title: 'Food Supply & Agricultural Production',
      desc: 'Track crop production, food imports, stock levels, and supply distribution by commodity group.',
      tags: ['Cereals', 'Legumes', 'Livestock'],
    },
    {
      featured: false,
      category: 'Prices · Access',
      title: 'Economic Access & Food Prices',
      desc: 'Food price indices, purchasing power metrics, poverty rates, and household expenditure data by region.',
      tags: ['CPI', 'Price Volatility', 'Income Quintiles'],
    },
    {
      featured: false,
      category: 'Nutrition · Utilization',
      title: 'Nutrition Status & Dietary Quality',
      desc: 'Stunting, wasting, anemia, and dietary diversity scores disaggregated by age, gender, and wilaya.',
      tags: ['Stunting', 'Wasting', 'Anemia'],
    },
    {
      featured: false,
      category: 'Risk · Stability',
      title: 'Vulnerability & Stability Index',
      desc: 'Shock exposure, seasonal food insecurity, climate risk scores, and IPC phase classification by area.',
      tags: ['Rainfall Index', 'IPC Phases', 'Market Shocks'],
    },
    {
      featured: false,
      category: 'Global Goals · SDG',
      title: 'SDG 2 — Zero Hunger Tracker',
      desc: 'Algeria\'s progress against SDG 2 targets, aligned with FAO global methodology and reporting frameworks.',
      tags: ['SDG 2.1', 'SDG 2.2', 'FAO Aligned'],
    },
  ];
  
  export default function DashboardsPage() {
    return (
      <div className="page">
        <div className="page-header">
          <div className="page-eyebrow">Section 01</div>
          <div className="page-title">Interactive Dashboards</div>
          <div className="page-desc">Visual analytics tools to monitor food security performance, trends, and disparities across Algeria's 48 wilayas.</div>
        </div>
  
        <div className="dash-grid">
          {dashboards.map((d, i) => (
            <div key={i} className={`dash-card${d.featured ? ' featured' : ''}`}>
              <div className="dash-category">{d.category}</div>
              <div className="dash-title">{d.title}</div>
              <div className="dash-desc">{d.desc}</div>
              {d.bars && (
                <div className="dash-preview">
                  {d.bars.map((b, j) => (
                    <div key={j} className={`bar${b.hi ? ' highlight' : ''}`} style={{ height: b.h, minWidth: '18px' }} />
                  ))}
                </div>
              )}
              <div className="dash-tags">
                {d.tags.map(tag => <span key={tag} className="dash-tag">{tag}</span>)}
              </div>
              <span className="dash-launch">↗ Launch</span>
            </div>
          ))}
        </div>
      </div>
    );
  }