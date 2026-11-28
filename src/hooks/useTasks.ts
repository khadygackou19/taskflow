import { useCallback, useEffect, useState } from 'react';
import type { Task } from '../api/types';
import { fetchTasks } from '../api/tasksApi';
import { getErrorMessage, isAbortError } from '../api/http';

export function useTasks(projectId: number, search: string) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setIsLoading(true);
    setError(null);

    fetchTasks(projectId, search, controller.signal)
      .then((data) => {
        setTasks(data);
        setIsLoading(false);
      })
      .catch((err: unknown) => {
        if (isAbortError(err)) return;      // requête annulée : on ignore
        setError(getErrorMessage(err));
        setIsLoading(false);
      });

    return () => controller.abort();         // nettoyage : annule la requête en cours
  }, [projectId, search, reloadCount]);

  const reload = useCallback(() => setReloadCount((c) => c + 1), []);

  return { tasks, isLoading, error, reload };
}