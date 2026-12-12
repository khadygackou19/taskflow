import type { Priority } from '../api/types';
import { priorityLabels } from '../utils/labels';

interface PriorityBadgeProps {
  priority: Priority;
}


const styles: Record<Priority, string> = {
  LOW: 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200',
  MEDIUM: 'bg-orange-100 text-orange-800 dark:bg-orange-900/50 dark:text-orange-200',
  HIGH: 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-200',
};

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  return (
    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${styles[priority]}`}>
      {priorityLabels[priority]}
    </span>
  );
}