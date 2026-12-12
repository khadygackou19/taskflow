import type { Priority } from '../api/types';
import { priorityLabels } from '../utils/labels';

interface PriorityBadgeProps {
  priority: Priority;
}

const styles: Record<Priority, string> = {
  LOW: 'bg-slate-200 text-slate-700',
  MEDIUM: 'bg-orange-100 text-orange-800',
  HIGH: 'bg-red-100 text-red-800',
};

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  return (
    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${styles[priority]}`}>
      {priorityLabels[priority]}
    </span>
  );
}