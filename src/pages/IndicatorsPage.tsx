import { useState } from 'react';
import { indicatorData} from '../data/Indicators';
import type { DimensionKey } from '../data/Indicators';

const dimList: { key: DimensionKey; label: string }[] = [
  { key: 'availability', label: 'Availability' },
  { key: 'access',       label: 'Access' },
  { key: 'utilization',  label: 'Utilization' },
  { key: 'stability',    label: 'Stability' },
  { key: 'composite',    label: 'Composite Indices' },
  { key: 'socio',        label: 'Socioeconomic' },
];

export default function IndicatorsPage() {
  const [activeDim, setActiveDim] = useState<DimensionKey>('availability');
  const indicators = indicatorData[activeDim];

  return (
    <div className="page">
      <div className="page-header">
        <div className="page-eyebrow">Section 03</div>
        <div className="page-title">Indicator Definitions</div>
        <div className="page-desc">Standardized definitions, units, sources, and metadata for all indicators tracked in the FSADW.</div>
      </div>

      <div className="indicators-layout">
        <div className="ind-sidebar">
          <div className="ind-sidebar-label">Dimension</div>
          <div className="ind-nav">
            {dimList.map(d => (
              <button key={d.key} className={`ind-nav-item${activeDim === d.key ? ' active' : ''}`} onClick={() => setActiveDim(d.key)}>
                {d.label}
              </button>
            ))}
          </div>
        </div>

        <div className="ind-cards">
          {indicators.map(ind => (
            <div key={ind.code} className="ind-card">
              <div className="ind-card-header">
                <span className="ind-code">{ind.code}</span>
                <span className="ind-name">{ind.name}</span>
                <span className="ind-dim-tag">{ind.dim}</span>
              </div>
              <div className="ind-body">
                <p className="ind-definition">{ind.def}</p>
                <div className="ind-meta">
                  {[
                    ['Unit', ind.unit], ['Source', ind.source], ['Frequency', ind.freq],
                    ['Geographic Level', ind.level], ['Threshold / Target', ind.threshold], ['SDG Linkage', ind.sdg],
                  ].map(([label, val]) => (
                    <div key={label} className="ind-meta-item">
                      <label>{label}</label>
                      <span>{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}