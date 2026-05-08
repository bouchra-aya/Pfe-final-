type Page = 'home' | 'dashboards' | 'reports' | 'indicators' | 'insights' | 'contact';
 
interface SidebarProps {
  activePage: Page;
  onNavigate: (page: Page) => void;
  isOpen: boolean;
  collapsed: boolean;
  onToggleCollapse: () => void;
}
 
export default function Sidebar({ activePage, onNavigate, isOpen, collapsed, onToggleCollapse }: SidebarProps) {
  return (
    <nav
      id="sidebar"
      className={isOpen ? 'open' : ''}
      style={{
        width: collapsed ? '60px' : 'var(--sidebar-w)',
        minWidth: collapsed ? '60px' : 'var(--sidebar-w)',
        transition: 'width 0.25s ease, min-width 0.25s ease',
        overflow: 'hidden',
      }}
    >
      {/* LOGO */}
      <div className="sidebar-logo" style={{ display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'space-between', padding: collapsed ? '18px 0' : '22px 20px 18px' }}>
        {!collapsed && (
          <div>
            <div className="logo-tag">Data Warehouse</div>
            <div className="logo-name">FS<span>·</span>ADW</div>
          </div>
        )}
        {collapsed && (
          <div style={{ fontFamily: 'var(--mono)', fontSize: '13px', fontWeight: 700, color: '#fff' }}>FS</div>
        )}
        <button
          onClick={onToggleCollapse}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          style={{
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.12)',
            color: 'rgba(255,255,255,0.6)',
            borderRadius: '6px',
            width: '26px', height: '26px',
            cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '12px',
            flexShrink: 0,
            transition: 'background 0.15s',
            marginLeft: collapsed ? 0 : '8px',
          }}
          onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.15)')}
          onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.08)')}
        >
          {collapsed ? '›' : '‹'}
        </button>
      </div>
 
      {!collapsed && <div className="sidebar-section-label">Main</div>}
 
      <NavItem icon="⌂" label="Overview"    page="home"       active={activePage === 'home'}       collapsed={collapsed} onNavigate={onNavigate} />
 
      {!collapsed && <><div className="sidebar-divider" /><div className="sidebar-section-label">Data</div></>}
      {collapsed   && <div className="sidebar-divider" style={{ margin: '6px 10px' }} />}
 
      <NavItem icon="▦" label="Dashboards"  page="dashboards" active={activePage === 'dashboards'} collapsed={collapsed} onNavigate={onNavigate} badge="6" />
      <NavItem icon="⊞" label="Reports"     page="reports"    active={activePage === 'reports'}    collapsed={collapsed} onNavigate={onNavigate} badge="12" />
     
 
      {!collapsed && <><div className="sidebar-divider" /><div className="sidebar-section-label">Knowledge</div></>}
      {collapsed   && <div className="sidebar-divider" style={{ margin: '6px 10px' }} />}

      <NavItem icon="◎" label="FS Insights" page="insights"   active={activePage === 'insights'}   collapsed={collapsed} onNavigate={onNavigate} />
      <NavItem icon="≡" label="Indicators"  page="indicators" active={activePage === 'indicators'} collapsed={collapsed} onNavigate={onNavigate} badge="120+" />
      {!collapsed && <><div className="sidebar-divider" /><div className="sidebar-section-label">Other</div></>}
      {collapsed   && <div className="sidebar-divider" style={{ margin: '6px 10px' }} />}
 
      <NavItem icon="✉" label="Contact Us"  page="contact"    active={activePage === 'contact'}    collapsed={collapsed} onNavigate={onNavigate} />
 
      {!collapsed && (
        <div className="sidebar-footer">
          <div><span className="status-dot"></span>System Online</div>
          <div>Last updated: 2024-Q4</div>
          <div style={{ marginTop: '4px' }}>© 2024 FSADW</div>
        </div>
      )}
      {collapsed && (
        <div style={{ marginTop: 'auto', padding: '16px 0', display: 'flex', justifyContent: 'center' }}>
          <span className="status-dot" title="System Online"></span>
        </div>
      )}
    </nav>
  );
}
 
interface NavItemProps {
  icon: string;
  label: string;
  page: Page;
  active: boolean;
  collapsed: boolean;
  onNavigate: (page: Page) => void;
  badge?: string;
}
 
function NavItem({ icon, label, page, active, collapsed, onNavigate, badge }: NavItemProps) {
  return (
    <div
      className={`nav-item ${active ? 'active' : ''}`}
      onClick={() => onNavigate(page)}
      title={collapsed ? label : undefined}
      style={{
        justifyContent: collapsed ? 'center' : undefined,
        padding: collapsed ? '10px 0' : undefined,
      }}
    >
      <span className="nav-icon">{icon}</span>
      {!collapsed && <span>{label}</span>}
      {!collapsed && badge && <span className="nav-badge">{badge}</span>}
    </div>
  );
}