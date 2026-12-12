import { NavLink, Outlet } from 'react-router';
import { Header } from '../components/Header';

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded px-3 py-1 text-sm ${isActive ? 'bg-white/20 font-semibold' : 'hover:bg-white/10'}`;

export function AppLayout() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header>
        <nav className="flex gap-2">
          <NavLink to="/projects" className={linkClass}>
            Projets
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            À propos
          </NavLink>
        </nav>
      </Header>
      <main className="mx-auto max-w-6xl p-6">
        <Outlet />
      </main>
    </div>
  );
}