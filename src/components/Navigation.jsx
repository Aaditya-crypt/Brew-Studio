import { Link, NavLink } from 'react-router-dom';
import Icon from './Icon';

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: 'home' },
  { to: '/history', label: 'History', icon: 'history' },
  { to: '/settings', label: 'Settings', icon: 'settings' },
];

export function Logo() {
  return (
    <Link to="/dashboard" className="logo">
      <span className="logo-mark"><Icon name="cup" /></span>
      BrewStudio
    </Link>
  );
}

// One component: a sidebar on large screens, a bottom bar on mobile (see CSS).
export default function Navigation() {
  return (
    <aside className="sidebar">
      <Logo />
      <nav aria-label="Main">
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} className="nav-link">
            <Icon name={link.icon} />
            <span>{link.label}</span>
          </NavLink>
        ))}
      </nav>
      <p className="sidebar-note">Good coffee takes a little time.</p>
    </aside>
  );
}
