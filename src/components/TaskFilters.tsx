import { useEffect, useState } from 'react';
import type { TaskStatus } from '../api/types';
import { useDebounce } from '../hooks/useDebounce';
import { isStatus, statuses } from '../utils/guards';
import { statusLabels } from '../utils/labels';

interface TaskFiltersProps {
  status: TaskStatus | null;
  query: string;
  onStatusChange: (status: TaskStatus | null) => void;
  onQueryChange: (query: string) => void;
}

export function TaskFilters({ status, query, onStatusChange, onQueryChange }: TaskFiltersProps) {
  // Le champ garde son propre texte ; l'URL n'est mise à jour qu'après 300 ms sans frappe
  const [text, setText] = useState(query);
  const debouncedText = useDebounce(text.trim(), 300);

  useEffect(() => {
    onQueryChange(debouncedText);
  }, [debouncedText]);

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <div className="flex-1">
        <label htmlFor="search" className="sr-only">
          Rechercher une tâche
        </label>
        <input
          id="search"
          type="search"
          placeholder="Rechercher…"
          className="w-full rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-sm"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="status-filter" className="sr-only">
          Filtrer par statut
        </label>
        <select
          id="status-filter"
          className="w-full rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-sm"
          value={status ?? ''}
          onChange={(e) => onStatusChange(isStatus(e.target.value) ? e.target.value : null)}
        >
          <option value="">Tous les statuts</option>
          {statuses.map((s) => (
            <option key={s} value={s}>
              {statusLabels[s]}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}