
import { LayoutDashboard, ArrowLeftRight, Lightbulb, Sun, Moon, Shield, Eye, ChevronDown } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import './Sidebar.css';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
  { id: 'insights', label: 'Insights', icon: Lightbulb },
];

export default function Sidebar() {
  const { activeSection, setSection, role, setRole, theme, toggleTheme } = useApp();

  return (
    <aside className="sidebar">

      <div className="sidebar__logo">
        <div className="sidebar__logo-icon">
          <svg viewBox="0 0 32 32" width="28" height="28" fill="none">
            <rect width="32" height="32" rx="8" fill="url(#logo-gradient)" />
            <path d="M8 22V10h4l4 6 4-6h4v12h-4v-6.5l-4 5.5-4-5.5V22H8z" fill="white" />
            <defs>
              <linearGradient id="logo-gradient" x1="0" y1="0" x2="32" y2="32">
                <stop stopColor="#14b8a6" />
                <stop offset="1" stopColor="#0d9488" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div className="sidebar__logo-text">
          <span className="sidebar__brand">FinDash</span>
          <span className="sidebar__tagline">Finance Dashboard</span>
        </div>
      </div>


      <nav className="sidebar__nav">
        <div className="sidebar__nav-label">Menu</div>
        {NAV_ITEMS.map(item => (
          <button
            key={item.id}
            className={`sidebar__nav-item ${activeSection === item.id ? 'sidebar__nav-item--active' : ''}`}
            onClick={() => setSection(item.id)}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar__footer">
        <div className="sidebar__role">
          <div className="sidebar__nav-label">Role</div>
          <div className="sidebar__role-select-wrapper">
            {role === 'admin' ? <Shield size={16} /> : <Eye size={16} />}
            <select
              className="sidebar__role-select"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              aria-label="Switch role"
            >
              <option value="admin">Admin</option>
              <option value="viewer">Viewer</option>
            </select>
            <ChevronDown size={14} className="sidebar__role-chevron" />
          </div>
        </div>


        <button className="sidebar__theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
        </button>
      </div>
    </aside>
  );
}
