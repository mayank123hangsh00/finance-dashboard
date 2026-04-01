
import { Menu, Sun, Moon, Shield, Eye } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Badge from '../common/Badge';
import './Header.css';

const SECTION_TITLES = {
  dashboard: 'Dashboard',
  transactions: 'Transactions',
  insights: 'Insights',
};

const SECTION_SUBTITLES = {
  dashboard: 'Your financial overview at a glance',
  transactions: 'View and manage all your transactions',
  insights: 'Understand your spending patterns',
};

export default function Header({ onMenuClick }) {
  const { activeSection, role, theme, toggleTheme } = useApp();

  return (
    <header className="header">
      <div className="header__left">
        <button className="header__menu-btn" onClick={onMenuClick} aria-label="Toggle menu">
          <Menu size={22} />
        </button>
        <div className="header__title-group">
          <h1 className="header__title">{SECTION_TITLES[activeSection]}</h1>
          <p className="header__subtitle">{SECTION_SUBTITLES[activeSection]}</p>
        </div>
      </div>

      <div className="header__right">
        <Badge
          variant={role === 'admin' ? 'filled' : 'outline'}
          className="header__role-badge"
        >
          {role === 'admin' ? <Shield size={12} /> : <Eye size={12} />}
          {role === 'admin' ? 'Admin' : 'Viewer'}
        </Badge>

        <button className="header__icon-btn" onClick={toggleTheme} aria-label="Toggle theme">
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <div className="header__avatar" aria-label="User profile">
          <span>M</span>
        </div>
      </div>
    </header>
  );
}
