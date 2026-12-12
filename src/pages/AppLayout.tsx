import { NavLink, Outlet, useNavigate } from 'react-router';
import { useCurrentUser, useAuth } from '../auth/AuthContext';
import { Header } from '../components/Header';
import { useTheme } from '../theme/ThemeContext';

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded px-3 py-1 text-sm ${isActive ? 'bg-white/20 font-semibold' : 'hover:bg-white/10'}`;

export function AppLayout() {
  const user = useCurrentUser();
  const { logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    void navigate('/login', { replace: true });
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100">
      <Header>
        <div className="flex flex-wrap items-center gap-3">
          <nav className="flex gap-2">
            <NavLink to="/projects" className={linkClass}>
              Projets
            </NavLink>
            <NavLink to="/about" className={linkClass}>
              À propos
            </NavLink>
          </nav>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Passer au thème clair' : 'Passer au thème sombre'}
            className="rounded px-2 py-1 text-sm hover:bg-white/10"
          >
            {theme === 'dark' ? '☀️ Clair' : '🌙 Sombre'}
          </button>
          <span className="text-sm text-indigo-100">{user.name}</span>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded bg-white/15 px-3 py-1 text-sm hover:bg-white/25"
          >
            Déconnexion
          </button>
        </div>
      </Header>
      <main className="mx-auto max-w-6xl p-6">
        <Outlet />
      </main>
    </div>
  );
}