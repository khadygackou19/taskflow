import { Link } from 'react-router';
import type { Role } from '../api/types';
import { ErrorMessage } from '../components/ErrorMessage';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useMemberships } from '../hooks/useProjects';

// Provisoire : l'authentification arrive au J5 (l'utilisateur connecté remplacera cette constante)
const CURRENT_USER_ID = 1;

const roleLabels: Record<Role, string> = { OWNER: 'Propriétaire', MEMBER: 'Membre' };

export function ProjectsPage() {
  useDocumentTitle('TaskFlow · Projets');
  const { memberships, isLoading, error, reload } = useMemberships(CURRENT_USER_ID);

  return (
    <section>
      <h2 className="mb-4 text-xl font-semibold">Mes projets</h2>

      {error && <ErrorMessage message={error.message} onRetry={reload} />}
      {isLoading && memberships.length === 0 && error === null && (
        <p className="text-slate-500">Chargement…</p>
      )}
      {!isLoading && error === null && memberships.length === 0 && (
        <p className="italic text-slate-500">Vous n’êtes membre d’aucun projet.</p>
      )}

      <ul className="grid gap-4 md:grid-cols-2">
        {memberships.map((m) => (
          <li key={m.id}>
            <Link
              to={`/projects/${m.projectId}`}
              className="block rounded-xl border border-slate-200 bg-white p-4 shadow-sm hover:border-indigo-400"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold text-slate-900">{m.project.name}</h3>
                <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-xs font-medium text-indigo-800">
                  {roleLabels[m.role]}
                </span>
              </div>
              <p className="mt-1 text-sm text-slate-600">{m.project.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}