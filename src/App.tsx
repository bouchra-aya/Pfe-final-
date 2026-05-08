import { useState } from 'react'
import './index.css'
import Sidebar from './components/SideBar'
import Topbar from './components/TopBar'
import HomePage from './pages/HomePage'
import DashboardsPage from './pages/DashboardsPage'
import ReportsPage from './pages/ReportsPage'
import IndicatorsPage from './pages/IndicatorsPage'
import InsightsPage from './pages/InsightsPage'
import ContactPage from './pages/ContactPage'

type Page = 'home' | 'dashboards' | 'reports' | 'indicators' | 'insights' | 'contact'

export default function App() {
  const [activePage, setActivePage] = useState<Page>('home')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)

  const navigate = (page: Page) => {
    setActivePage(page)
    setSidebarOpen(false)
  }

  return (
    <div style={{ display: 'flex', width: '100vw', height: '100vh', overflow: 'hidden' }}>
      <button className="mobile-toggle" onClick={() => setSidebarOpen(o => !o)}>☰</button>
      <Sidebar
        activePage={activePage}
        onNavigate={navigate}
        isOpen={sidebarOpen}
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed(o => !o)}
      />
      <div id="main">
        <Topbar
          activePage={activePage}
          onNavigate={navigate}
          onToggleSidebar={() => setSidebarOpen(o => !o)}
        />
        <div id="content">
          {activePage === 'home'       && <HomePage onNavigate={navigate} />}
          {activePage === 'dashboards' && <DashboardsPage />}
          {activePage === 'reports'    && <ReportsPage />}
          {activePage === 'indicators' && <IndicatorsPage />}
          {activePage === 'insights'   && <InsightsPage />}
          {activePage === 'contact'    && <ContactPage />}
        </div>
      </div>
    </div>
  )
}