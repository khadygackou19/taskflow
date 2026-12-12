import type { Priority, TaskStatus } from '../api/types';

export const statuses: TaskStatus[] = ['TODO', 'DOING', 'DONE'];
export const priorities: Priority[] = ['LOW', 'MEDIUM', 'HIGH'];


export function isStatus(value: string): value is TaskStatus {
  return (statuses as string[]).includes(value);
}

export function isPriority(value: string): value is Priority {
  return (priorities as string[]).includes(value);
}