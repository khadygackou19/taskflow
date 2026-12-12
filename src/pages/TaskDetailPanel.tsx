import type { ReactNode } from 'react';
import { Link, useLocation, useParams } from 'react-router';
import { ErrorMessage } from '../components/ErrorMessage';
import { PriorityBadge } from '../components/PriorityBadge';
import { useComments, useTask } from '../hooks/useTaskDetail';
import { formatDate } from '../utils/dates';
import { statusLabels } from '../utils/labels';
import { parseId } from '../utils/ids';

interface PanelProps {
  children: ReactNode;
  closeTo: { pathname: string; search: string };
}

function Panel({ children, closeTo }: PanelProps) {
  return (
    <aside
      aria-label="Détail de la tâche"
      className="fixed inset-y-0 right-0 z-10 w-full max-w-md overflow-y-auto border-l border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5 shadow-xl"
    >
      <Link to={closeTo} className="float-right text-sm text-slate-500 dark:text-slate-400 hover:underline">
        Fermer ✕
      </Link>
      {children}
    </aside>
  );
}

// Valide les paramètres de l'URL puis délègue (les hooks ne peuvent pas être conditionnels)
export function TaskDetailPanel() {
  const { projectId, taskId } = useParams();
  const location = useLocation();
  const pid = parseId(projectId);
  const tid = parseId(taskId);
  const closeTo = { pathname: `/projects/${projectId ?? ''}`, search: location.search };

  if (pid === null || tid === null) {
    return (
      <Panel closeTo={closeTo}>
        <p className="mt-8">Tâche introuvable.</p>
      </Panel>
    );
  }
  return <TaskDetail key={tid} projectId={pid} taskId={tid} closeTo={closeTo} />;
}

interface TaskDetailProps {
  projectId: number;
  taskId: number;
  closeTo: { pathname: string; search: string };
}

function TaskDetail({ projectId, taskId, closeTo }: TaskDetailProps) {
  const { task, isLoading, error, reload } = useTask(taskId);
  const comments = useComments(taskId);

  if (error?.status === 404 || (task && task.projectId !== projectId)) {
    return (
      <Panel closeTo={closeTo}>
        <p className="mt-8">Tâche introuvable.</p>
      </Panel>
    );
  }
  if (error) {
    return (
      <Panel closeTo={closeTo}>
        <div className="mt-8">
          <ErrorMessage message={error.message} onRetry={reload} />
        </div>
      </Panel>
    );
  }
  if (isLoading || task === null) {
    return (
      <Panel closeTo={closeTo}>
        <p className="mt-8 text-slate-500 dark:text-slate-400">Chargement…</p>
      </Panel>
    );
  }

  return (
    <Panel closeTo={closeTo}>
      <h3 className="mt-6 text-lg font-semibold">{task.title}</h3>
      <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
        <span>{statusLabels[task.status]}</span>
        <PriorityBadge priority={task.priority} />
        <span>{task.dueDate ? `Échéance : ${formatDate(task.dueDate)}` : 'Pas d’échéance'}</span>
      </div>
      <p className="mt-4 text-slate-700 dark:text-slate-200">{task.description || 'Aucune description.'}</p>

      <h4 className="mt-6 font-semibold">Commentaires ({comments.comments.length})</h4>
      {comments.error && (
        <div className="mt-2">
          <ErrorMessage message={comments.error.message} onRetry={comments.reload} />
        </div>
      )}
      {!comments.isLoading && comments.error === null && comments.comments.length === 0 && (
        <p className="mt-2 text-sm italic text-slate-500 dark:text-slate-400">Aucun commentaire.</p>
      )}
      <ul className="mt-2 flex flex-col gap-3">
        {comments.comments.map((c) => (
          <li key={c.id} className="rounded-md bg-slate-100 dark:bg-slate-800/60 p-3 text-sm">
            {}
            <p className="font-medium">
              {c.user.name}{' '}
              <span className="font-normal text-slate-500 dark:text-slate-400">· {formatDate(c.createdAt)}</span>
            </p>
            <p className="mt-1 text-slate-700 dark:text-slate-200">{c.body}</p>
          </li>
        ))}
      </ul>
    </Panel>
  );
}