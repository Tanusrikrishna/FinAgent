import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Wallet,
  MessageCircle,
  Target,
  FileText,
  User,
  Settings,
  LogOut,
} from 'lucide-react';
import { logout } from '../services/authservice';
import './dashboardlayout.css';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/tracking', label: 'Daily tracking', icon: Wallet },
  { to: '/coach', label: 'AI coach', icon: MessageCircle },
  { to: '/goals', label: 'Goals & scenarios', icon: Target },
  { to: '/reports', label: 'Monthly reports', icon: FileText },
  { to: '/profile', label: 'Profile', icon: User },
];

function DashboardLayout() {
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <div className="shell">
      <aside className="shell__sidebar">
        <div className="shell__brand">
          <span className="shell__mark">FA</span>
          <span className="shell__wordmark">FinAgent</span>
        </div>

        <nav className="shell__nav">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `shell__link ${isActive ? 'shell__link--active' : ''}`}
            >
              <Icon size={17} strokeWidth={1.75} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="shell__bottom">
          <NavLink
            to="/settings"
            className={({ isActive }) => `shell__link ${isActive ? 'shell__link--active' : ''}`}
          >
            <Settings size={17} strokeWidth={1.75} />
            <span>Settings</span>
          </NavLink>
          <button className="shell__link" type="button" onClick={handleLogout}>
            <LogOut size={17} strokeWidth={1.75} />
            <span>Log out</span>
          </button>
        </div>
      </aside>

      <div className="shell__body">
        <Outlet />
      </div>
    </div>
  );
}

export default DashboardLayout;
