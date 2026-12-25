import { NavLink, Outlet } from 'react-router-dom';
import { ModuleNavigation } from '../modules';

export default function AppShell() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <NavLink to="/communities" className="brand" aria-label="Umoja Community home">
          <span className="brand-mark">U</span>
          <span>Umoja Community</span>
        </NavLink>
        <nav className="main-nav" aria-label="Main navigation">
          <NavLink to="/communities" className="nav-link">
            Communities
          </NavLink>
          <ModuleNavigation />
        </nav>
      </header>
      <main className="page-container">
        <Outlet />
      </main>
      <footer className="site-footer">
        <span>Umoja Community</span>
        <span>Connect, learn and grow together.</span>
      </footer>
    </div>
  );
}
