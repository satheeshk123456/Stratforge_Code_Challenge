import { useState, useEffect, useCallback } from 'react';
import type { ApiState } from '../types';

export function useFetch<T>(fetcher: () => Promise<T>): ApiState<T> & { refetch: () => void } {
  const [state, setState] = useState<ApiState<T>>({
    data: null,
    loading: true,
    error: null,
  });

  const load = useCallback(() => {
    setState({ data: null, loading: true, error: null });
    fetcher()
      .then((data) => setState({ data, loading: false, error: null }))
      .catch((err: Error) =>
        setState({ data: null, loading: false, error: err.message })
      );
  }, [fetcher]);

  useEffect(() => {
    load();
  }, [load]);

  return { ...state, refetch: load };
}
