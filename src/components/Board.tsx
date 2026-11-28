import { useState } from 'react';
import type { NewTask, TaskStatus } from '../api/types';
import { createTask, deleteTask, updateTaskStatus } from '../api/tasksApi';
import { getErrorMessage } from '../api/http';
import { useTasks } from '../hooks/useTasks';
import { useDebounce } from '../hooks/useDebounce';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { statusLabels } from '../utils/labels';
import { Column } from './Column';
import { TaskCard } from './TaskCard';
import { TaskForm } from './TaskForm';
import { TaskStats } from './TaskStats';

interface BoardProps {
  projectId: number;
}

const statuses: TaskStatus[] = ['TODO', 'DOING', 'DONE'];

export function Board({ projectId }: BoardProps) {
  const [query, setQuery] = useState('');
  const [actionError, setActionError] = useState<string | null>(null);

  const debouncedQuery = useDebounce(query.trim(), 300);
  const { tasks, isLoading, error, reload } = useTasks(projectId, debouncedQuery);
  useDocumentTitle(`TaskFlow · ${tasks.length} tâche(s)`);

  // Exécute une écriture sur l'API, puis recharge la liste
  async function runAction(action: () => Promise<unknown>) {
    setActionError(null);
    try {
      await action();
      reload();
    } catch (err) {
      setActionError(getErrorMessage(err));
    }
  }

  function handleAddTask(newTask: NewTask) {
    return runAction(() => createTask(newTask));
  }

  function handleStatusChange(id: number, status: TaskStatus) {
    void runAction(() => updateTaskStatus(id, status));
  }

  function handleDeleteTask(id: number) {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    if (!window.confirm(`Supprimer la tâche « ${task.title} » ?`)) return;
    void runAction(() => deleteTask(id));
  }

  const showBoard = !error && !(isLoading && tasks.length === 0);

  return (
    <div className="flex flex-col gap-6">
      <TaskStats tasks={tasks} />
      <TaskForm projectId={projectId} onAddTask={handleAddTask} />

      <div>
        <label htmlFor="search" className="sr-only">Rechercher une tâche</label>
        <input
          id="search"
          type="search"
          placeholder="Rechercher…"
          className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {actionError && (
        <p role="alert" className="rounded-md bg-red-100 p-3 text-sm text-red-800">{actionError}</p>
      )}

      {error && (
        <div role="alert" className="rounded-md bg-red-100 p-4 text-sm text-red-800">
          <p>{error}</p>
          <button type="button" onClick={reload} className="mt-2 rounded bg-red-700 px-3 py-1 text-white">
            Réessayer
          </button>
        </div>
      )}

      {isLoading && tasks.length === 0 && !error && (
        <p className="text-center text-slate-500">Chargement…</p>
      )}

      {showBoard && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {statuses.map((status) => {
            const columnTasks = tasks.filter((t) => t.status === status);
            return (
              <Column key={status} title={statusLabels[status]} count={columnTasks.length}>
                {columnTasks.map((task) => (
                  <TaskCard key={task.id} task={task} onStatusChange={handleStatusChange} onDelete={handleDeleteTask} />
                ))}
              </Column>
            );
          })}
        </div>
      )}
    </div>
  );
}