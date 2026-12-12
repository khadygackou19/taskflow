import type { NewTask, Task, TaskStatus } from './types';
import { http } from './http';

export function fetchTasks(projectId: number, search: string, signal?: AbortSignal): Promise<Task[]> {
  const q = search === '' ? '' : `&q=${encodeURIComponent(search)}`;
  return http<Task[]>(`/tasks?projectId=${projectId}&_sort=createdAt&_order=desc${q}`, { signal });
}

export function createTask(task: NewTask): Promise<Task> {
  return http<Task>('/tasks', { method: 'POST', body: task });
}

export function updateTaskStatus(id: number, status: TaskStatus): Promise<Task> {
  return http<Task>(`/tasks/${id}`, { method: 'PATCH', body: { status } });
}

export function deleteTask(id: number): Promise<unknown> {
  return http<unknown>(`/tasks/${id}`, { method: 'DELETE' });
}
export function fetchTask(id: number, signal?: AbortSignal): Promise<Task> {
  return http<Task>(`/tasks/${id}`, { signal });
}