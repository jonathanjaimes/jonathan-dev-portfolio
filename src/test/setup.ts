import '@testing-library/jest-dom/vitest';
import { afterEach, beforeEach } from 'vitest';
import { cleanup } from '@testing-library/react';
import { clearToken } from '@/api/token';

beforeEach(() => {
  // El token vive en localStorage *y* en memoria: hay que limpiar ambos,
  // de lo contrario una sesión se filtra entre tests.
  clearToken();
  window.localStorage.clear();
});

afterEach(() => {
  cleanup();
});
