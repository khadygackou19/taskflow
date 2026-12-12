import type { Task } from '../api/types';

export function isOverdue(task: Task): boolean {
  if (task.dueDate === null || task.status === 'DONE') return false;
  return new Date(`${task.dueDate}T23:59:59`) < new Date();
}


export function todayISO(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

export function formatDate(iso: string): string {
  return new Date(`${iso.slice(0, 10)}T00:00:00`).toLocaleDateString('fr-FR');
}