import { Link, Outlet, useParams, useSearchParams } from 'react-router';
import type { TaskStatus } from '../api/types';
import { Board } from '../components/Board';
import { ErrorMessage } from '../components/ErrorMessage';
import { TaskFilters } from '../components/TaskFilters';
import { useProject } from '../hooks/useProjects';
import { isStatus } from '../utils/guards';
import { parseId } from '../utils/ids';
import { NotFoundPage } from './NotFoundPage';

// Validation de :projectId avant tout appel API
export function ProjectBoardPage() {
  const { projectId } = useParams();
  const id = parseId(projectId);
  if (id === null) return <NotFoundPage />;
  // key : remet à zéro l'état du board quand on change de projet
  return <ProjectBoard key={id} projectId={id} />;
}

interface ProjectBoardProps {
  projectId: number;
}

function ProjectBoard({ projectId }: ProjectBoardProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const { project, isLoading, error, reload } = useProject(projectId);

  // Les filtres vivent dans l'URL : F5, Retour et partage de lien fonctionnent
  const rawStatus = searchParams.get('status') ?? '';
  const status = isStatus(rawStatus) ? rawStatus : null;
  const query = searchParams.get('q') ?? '';

  function handleStatusChange(newStatus: TaskStatus | null) {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (newStatus === null) next.delete('status');
      else next.set('status', newStatus);
      return next;
    });
  }

  function handleQueryChange(newQuery: string) {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (newQuery === '') next.delete('q');
        else next.set('q', newQuery);
        return next;
      },
      { replace: true }, 
    );
  }

  if (error?.status === 404) return <NotFoundPage />;
  if (error) return <ErrorMessage message={error.message} onRetry={reload} />;
  if (isLoading || project === null) return <p className="text-slate-500">Chargement…</p>;

  return (
    <section>
      <Link to="/projects" className="text-sm text-indigo-700 hover:underline">
        ← Projets
      </Link>
      <h2 className="mt-1 text-2xl font-bold">{project.name}</h2>
      <p className="mb-6 text-slate-600">{project.description}</p>

      <Board projectId={projectId} status={status} query={query}>
        <TaskFilters
          status={status}
          query={query}
          onStatusChange={handleStatusChange}
          onQueryChange={handleQueryChange}
        />
      </Board>

      {}
      <Outlet />
    </section>
  );
}