import { Link } from 'react-router';
import type { Role } from '../api/types';
import { useCurrentUser } from '../auth/AuthContext';
import { ErrorMessage } from '../components/ErrorMessage';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useMemberships } from '../hooks/useProjects';

const roleLabels: Record<Role, string> = { OWNER: 'Propriétaire', MEMBER: 'Membre' };

export function ProjectsPage() {
  useDocumentTitle('TaskFlow · Projets');
  const user = useCurrentUser();
  const { memberships, isLoading, error, reload } = useMemberships(user.id);

  return (
    <section>
      <h2 className="mb-4 text-xl font-semibold">Mes projets</h2>

      {error && <ErrorMessage message={error.message} onRetry={reload} />}
      {isLoading && memberships.length === 0 && error === null && (
        <p className="text-slate-500 dark:text-slate-400">Chargement…</p>
      )}
      {!isLoading && error === null && memberships.length === 0 && (
        <p className="italic text-slate-500 dark:text-slate-400">Vous n’êtes membre d’aucun projet.</p>
      )}

      <ul className="grid gap-4 md:grid-cols-2">
        {memberships.map((m) => (
          <li key={m.id}>
            <Link
              to={`/projects/${m.projectId}`}
              className="block rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4 shadow-sm hover:border-indigo-400"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold text-slate-900 dark:text-slate-100">{m.project.name}</h3>
                <span className="rounded-full bg-indigo-100 dark:bg-indigo-900/50 px-2 py-0.5 text-xs font-medium text-indigo-800 dark:text-indigo-200">
                  {roleLabels[m.role]}
                </span>
              </div>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{m.project.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}