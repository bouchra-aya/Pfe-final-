type Page = 'home' | 'dashboards' | 'reports' | 'indicators' | 'insights' | 'contact';

const breadcrumbs: Record<Page, string> = {
  home: 'Overview',
  dashboards: 'Dashboards',
  reports: 'Reports',
  indicators: 'Indicators',
  insights: 'FS Insights',
  contact: 'Contact Us',
};

interface TopbarProps {
  activePage: Page;
  onNavigate: (page: Page) => void;
  onToggleSidebar: () => void;
}

export default function Topbar({ activePage, onNavigate }: TopbarProps) {
  return (
    <div id="topbar">
      <div className="topbar-breadcrumb">
        FSADW / <span>{breadcrumbs[activePage]}</span>
      </div>
      <div className="topbar-right">
        <span className="topbar-tag">DZ · 48 WILAYAS · 2008–2024</span>
        <button className="topbar-btn" onClick={() => onNavigate('contact')}>
          Request Access
        </button>
      </div>
    </div>
  );
}