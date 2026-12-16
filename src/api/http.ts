import { ApiError } from './errors';
import { handleMockRequest } from './mockServer';
import { getToken } from './token';

/**
 * Cliente HTTP.
 *
 * - Sin `VITE_API_URL` usa el servidor mock incluido en el bundle.
 * - Con `VITE_API_URL` habla con un backend REST real cuyo contrato es idéntico.
 */

const API_URL: string = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '') ?? '';

export const usingMockApi = API_URL === '';

export type QueryValue = string | number | boolean | undefined | null;

export interface RequestOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
  body?: unknown;
  query?: Record<string, QueryValue>;
  signal?: AbortSignal;
}

export function buildQuery(query: Record<string, QueryValue> = {}): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value === undefined || value === null || value === '') continue;
    params.set(key, String(value));
  }
  const serialized = params.toString();
  return serialized ? `?${serialized}` : '';
}

function authHeaders(): Record<string, string> {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const method = options.method ?? 'GET';
  const queryString = buildQuery(options.query);

  if (usingMockApi) {
    return handleMockRequest<T>({
      method,
      path,
      query: new URLSearchParams(queryString.replace(/^\?/, '')),
      body: options.body,
      headers: authHeaders(),
    });
  }

  const response = await fetch(`${API_URL}${path}${queryString}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...authHeaders(),
    },
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
    signal: options.signal,
  });

  const text = await response.text();
  const payload = text ? (JSON.parse(text) as unknown) : null;

  if (!response.ok) {
    const detail = payload as { message?: string; code?: string; details?: unknown } | null;
    throw new ApiError(
      response.status,
      detail?.message ?? `Error ${response.status}`,
      detail?.code ?? 'error',
      detail?.details,
    );
  }

  return payload as T;
}

/** Envuelve un error desconocido en un ApiError legible. */
export function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error;
  if (error instanceof DOMException && error.name === 'AbortError') {
    return new ApiError(499, 'Petición cancelada.', 'aborted');
  }
  if (error instanceof Error) {
    return new ApiError(0, 'No hemos podido conectar con el servidor. Revisa tu conexión.', 'network');
  }
  return new ApiError(0, 'Error inesperado.', 'unknown');
}
