import { useCallback, useEffect, useRef, useState } from 'react';
import { ApiError, toApiError } from '@/api';

export interface AsyncState<T> {
  data: T | null;
  loading: boolean;
  error: ApiError | null;
  /** Vuelve a lanzar la petición actual. */
  reload: () => void;
  /** Actualiza los datos en memoria sin volver a pedirlos. */
  mutate: (updater: (current: T | null) => T | null) => void;
}

/**
 * Ejecuta una promesa con estados de carga/error y cancelación real.
 * Se cancela la petición anterior cuando cambian las dependencias o se desmonta.
 */
export function useAsync<T>(
  task: (signal: AbortSignal) => Promise<T>,
  deps: readonly unknown[] = [],
  options: { enabled?: boolean } = {},
): AsyncState<T> {
  const { enabled = true } = options;
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(enabled);
  const [error, setError] = useState<ApiError | null>(null);
  const [nonce, setNonce] = useState(0);

  const taskRef = useRef(task);
  taskRef.current = task;

  useEffect(() => {
    if (!enabled) {
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    let active = true;
    setLoading(true);
    setError(null);

    taskRef
      .current(controller.signal)
      .then((result) => {
        if (!active) return;
        setData(result);
        setLoading(false);
      })
      .catch((cause: unknown) => {
        if (!active) return;
        const apiError = toApiError(cause);
        if (apiError.status === 499) return; // cancelada: no es un error de usuario
        setError(apiError);
        setLoading(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, nonce, enabled]);

  const reload = useCallback(() => setNonce((value) => value + 1), []);
  const mutate = useCallback((updater: (current: T | null) => T | null) => {
    setData((current) => updater(current));
  }, []);

  return { data, loading, error, reload, mutate };
}
