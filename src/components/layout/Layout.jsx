
import { useState } from 'react';
import { LayoutDashboard, ArrowLeftRight, Lightbulb, Sun, Moon, Shield, Eye, Settings } from 'lucide-react';
import Sidebar from './Sidebar';
import Header from './Header';
import { useApp } from '../../context/AppContext';
import './Layout.css';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
  { id: 'insights', label: 'Insights', icon: Lightbulb },
];

export default function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { activeSection, setSection, role, setRole, theme, toggleTheme } = useApp();

  const handleMenuClick = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="layout">
      {sidebarOpen && (
        <div className="layout__overlay" onClick={() => setSidebarOpen(false)} />
      )}

      <div className={sidebarOpen ? 'sidebar sidebar--open' : ''}>
        <Sidebar />
      </div>

      <main className="layout__main">
        <Header onMenuClick={handleMenuClick} />
        <div className="layout__content">
          {children}
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="mobile-nav">
        {NAV_ITEMS.map(item => (
          <button
            key={item.id}
            className={`mobile-nav__item ${activeSection === item.id ? 'mobile-nav__item--active' : ''}`}
            onClick={() => setSection(item.id)}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </button>
        ))}
        <button
          className="mobile-nav__item"
          onClick={toggleTheme}
        >
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          <span>Theme</span>
        </button>
        <button
          className="mobile-nav__item"
          onClick={() => setRole(role === 'admin' ? 'viewer' : 'admin')}
        >
          {role === 'admin' ? <Shield size={20} /> : <Eye size={20} />}
          <span>{role === 'admin' ? 'Admin' : 'Viewer'}</span>
        </button>
      </nav>
    </div>
  );
}
