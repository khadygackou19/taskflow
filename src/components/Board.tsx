import { useState, type ReactNode } from 'react';
import type { NewTask, TaskStatus } from '../api/types';
import { createTask, deleteTask, updateTaskStatus } from '../api/tasksApi';
import { getErrorMessage } from '../api/http';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useTasks } from '../hooks/useTasks';
import { statuses } from '../utils/guards';
import { statusLabels } from '../utils/labels';
import { Column } from './Column';
import { ErrorMessage } from './ErrorMessage';
import { TaskCard } from './TaskCard';
import { TaskForm } from './TaskForm';
import { TaskStats } from './TaskStats';


interface BoardProps {
  projectId: number;
  status: TaskStatus | null; 
  query: string; 
  canDelete: boolean;
  children?: ReactNode; 
}

export function Board({ projectId, status, query, canDelete, children }: BoardProps) {
  const [actionError, setActionError] = useState<string | null>(null);
  const { tasks, isLoading, error, reload } = useTasks(projectId, query);
  useDocumentTitle(`TaskFlow · ${tasks.length} tâche(s)`);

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
    void runAction(() => createTask(newTask));
  }

  function handleStatusChange(id: number, newStatus: TaskStatus) {
    void runAction(() => updateTaskStatus(id, newStatus));
  }

  function handleDeleteTask(id: number) {
    if (!canDelete) return; 
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    if (!window.confirm(`Supprimer la tâche « ${task.title} » ?`)) return;
    void runAction(() => deleteTask(id));
  }

 
  const visibleStatuses = status === null ? statuses : [status];
  const showColumns = error === null && !(isLoading && tasks.length === 0);

  return (
    <div className="flex flex-col gap-6">
      <TaskStats tasks={tasks} />
      <TaskForm projectId={projectId} onAddTask={handleAddTask} />
      {children}

      {actionError && <ErrorMessage message={actionError} />}
      {error && <ErrorMessage message={error} onRetry={reload} />}
      {isLoading && tasks.length === 0 && error === null && (
        <p className="text-center text-slate-500 dark:text-slate-400">Chargement…</p>
      )}

      {showColumns && (
        <div
          className={`grid grid-cols-1 gap-4 ${visibleStatuses.length === 3 ? 'md:grid-cols-3' : ''}`}
        >
          {visibleStatuses.map((s) => {
            const columnTasks = tasks.filter((t) => t.status === s);
            return (
              <Column key={s} title={statusLabels[s]} count={columnTasks.length}>
                {columnTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onStatusChange={handleStatusChange}
                    onDelete={handleDeleteTask}
                    canDelete={canDelete}
                  />
                ))}
              </Column>
            );
          })}
        </div>
      )}
    </div>
  );
}