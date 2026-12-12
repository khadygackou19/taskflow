import { useCallback, useEffect, useState } from 'react';
import { HttpError, getErrorMessage, isAbortError } from '../api/http';

export interface RequestError {
  message: string;
  status: number | null; 
}


export function useRequest<T>(
  fetcher: (signal: AbortSignal) => Promise<T>,
  deps: readonly unknown[],
) {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<RequestError | null>(null);
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setIsLoading(true);
    setError(null);

    fetcher(controller.signal)
      .then((result) => {
        setData(result);
        setIsLoading(false);
      })
      .catch((err: unknown) => {
        if (isAbortError(err)) return; 
        setError({
          message: getErrorMessage(err),
          status: err instanceof HttpError ? err.status : null,
        });
        setIsLoading(false);
      });

   
    return () => controller.abort();
  }, [...deps, reloadCount]);

  const reload = useCallback(() => setReloadCount((c) => c + 1), []);

  return { data, isLoading, error, reload };
}