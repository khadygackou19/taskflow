import { fetchComments } from '../api/commentsApi';
import { fetchTask } from '../api/tasksApi';
import { useRequest } from './useRequest';

export function useTask(taskId: number) {
  const { data, isLoading, error, reload } = useRequest(
    (signal) => fetchTask(taskId, signal),
    [taskId],
  );
  return { task: data, isLoading, error, reload };
}

export function useComments(taskId: number) {
  const { data, isLoading, error, reload } = useRequest(
    (signal) => fetchComments(taskId, signal),
    [taskId],
  );
  return { comments: data ?? [], isLoading, error, reload };
}