import { useState } from 'react';

type ReportType = 'all' | 'annual' | 'quarterly' | 'special';

const reports = [
  { year: '2024',    yearColor: 'var(--green-bright)', title: 'Algeria National Food Security Report 2024',      org: 'ONSA / MADR',             type: 'annual' as const,    pages: '84 pp' },
  { year: 'Q3 2024', yearColor: 'var(--accent)',       title: 'Food Price Monitoring Bulletin — Q3 2024',        org: 'Market Monitoring Unit',  type: 'quarterly' as const, pages: '22 pp' },
  { year: '2024',    yearColor: 'var(--warn)',          title: 'FIES Survey Results — Algeria 2024',              org: 'FAO / ONS',               type: 'special' as const,   pages: '38 pp' },
  { year: '2024',    yearColor: 'var(--warn)',          title: 'Nutrition Status of Children Under 5 — Northern Wilayas', org: 'MSPRH / UNICEF', type: 'special' as const,   pages: '56 pp' },
  { year: 'Q2 2024', yearColor: 'var(--accent)',       title: 'Agricultural Production & Cereal Balance — Q2 2024', org: 'MADR',             type: 'quarterly' as const, pages: '18 pp' },
  { year: '2023',    yearColor: 'var(--green-bright)', title: 'Algeria National Food Security Report 2023',      org: 'ONSA / MADR',             type: 'annual' as const,    pages: '80 pp' },
  { year: 'Q4 2023', yearColor: 'var(--accent)',       title: 'Food Price Monitoring Bulletin — Q4 2023',        org: 'Market Monitoring Unit',  type: 'quarterly' as const, pages: '20 pp' },
  { year: '2023',    yearColor: 'var(--warn)',          title: 'Drought Impact on Agricultural Output — Southern Wilayas', org: 'MADR / ANRH', type: 'special' as const,   pages: '44 pp' },
];

export default function ReportsPage() {
  const [activeFilter, setActiveFilter] = useState<ReportType>('all');
  const [dlStates, setDlStates] = useState<Record<number, boolean>>({});

  const handleDl = (i: number) => {
    setDlStates(s => ({ ...s, [i]: true }));
    setTimeout(() => setDlStates(s => ({ ...s, [i]: false })), 2000);
  };

  const filtered = activeFilter === 'all' ? reports : reports.filter(r => r.type === activeFilter);

  return (
    <div className="page">
      <div className="page-header">
        <div className="page-eyebrow">Section 02</div>
        <div className="page-title">Publications & Reports</div>
        <div className="page-desc">Downloadable analytical reports — annual, quarterly, and thematic — produced by MADR, ONS, ONSA, and partner institutions.</div>
      </div>

      <div className="reports-filter-bar">
        {(['all', 'annual', 'quarterly', 'special'] as ReportType[]).map(f => (
          <button key={f} className={`filter-btn${activeFilter === f ? ' active' : ''}`} onClick={() => setActiveFilter(f)}>
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <table className="reports-table">
        <thead>
          <tr>
            <th style={{ width: '80px' }}>Year</th>
            <th>Title</th>
            <th style={{ width: '100px' }}>Type</th>
            <th style={{ width: '90px' }}>Pages</th>
            <th style={{ width: '110px' }}>Download</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((r, i) => (
            <tr key={i}>
              <td><span style={{ fontFamily: 'var(--mono)', fontSize: '12px', color: r.yearColor }}>{r.year}</span></td>
              <td>
                <div className="rt-title">{r.title}</div>
                <div className="rt-org">{r.org}</div>
              </td>
              <td><span className={`report-type ${r.type}`}>{r.type.charAt(0).toUpperCase() + r.type.slice(1)}</span></td>
              <td><span style={{ fontFamily: 'var(--mono)', fontSize: '11px', color: 'var(--text-muted)' }}>{r.pages}</span></td>
              <td>
                <button className="rt-dl" onClick={() => handleDl(i)}>
                  {dlStates[i] ? '✓ Ready' : '↓ PDF'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}