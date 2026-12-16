/**
 * Almacén del token de sesión, aislado para que la capa HTTP pueda leerlo
 * sin acoplarse al contexto de React (evita dependencias circulares).
 */

const TOKEN_KEY = 'rn-portfolio:token';

let inMemoryToken: string | null = null;

function safeLocalStorage(): Storage | null {
  try {
    return typeof window !== 'undefined' ? window.localStorage : null;
  } catch {
    return null;
  }
}

export function getToken(): string | null {
  if (inMemoryToken) return inMemoryToken;
  const stored = safeLocalStorage()?.getItem(TOKEN_KEY) ?? null;
  inMemoryToken = stored;
  return stored;
}

export function setToken(token: string | null): void {
  inMemoryToken = token;
  const storage = safeLocalStorage();
  if (!storage) return;
  if (token) storage.setItem(TOKEN_KEY, token);
  else storage.removeItem(TOKEN_KEY);
}

export function clearToken(): void {
  setToken(null);
}

/* ------------------------------------------------------------------ */
/* Token de demostración (JWT-like, sin firma real)                    */
/* ------------------------------------------------------------------ */

export interface TokenPayload {
  sub: string;
  email: string;
  plan: string;
  exp: number;
}

const TOKEN_TTL_MS = 1000 * 60 * 60 * 12; // 12 horas

function base64UrlEncode(value: string): string {
  return btoa(unescape(encodeURIComponent(value)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

function base64UrlDecode(value: string): string {
  const padded = value.replace(/-/g, '+').replace(/_/g, '/');
  return decodeURIComponent(escape(atob(padded)));
}

export function signToken(payload: Omit<TokenPayload, 'exp'>): string {
  const header = base64UrlEncode(JSON.stringify({ alg: 'none', typ: 'JWT' }));
  const body = base64UrlEncode(
    JSON.stringify({ ...payload, exp: Date.now() + TOKEN_TTL_MS } satisfies TokenPayload),
  );
  return `${header}.${body}.demo`;
}

export function decodeToken(token: string): TokenPayload | null {
  try {
    const [, body] = token.split('.');
    if (!body) return null;
    const payload = JSON.parse(base64UrlDecode(body)) as TokenPayload;
    if (typeof payload.exp !== 'number' || payload.exp < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}
