import { describe, expect, it } from 'vitest';
import { ApiError } from '@/api/errors';
import { handleMockRequest } from './mockServer';
import { signToken } from './token';

function call<T>(
  method: string,
  path: string,
  options: { body?: unknown; token?: string | null; query?: Record<string, string> } = {},
): Promise<T> {
  const query = new URLSearchParams(options.query ?? {});
  return handleMockRequest<T>({
    method,
    path,
    query,
    body: options.body,
    headers: options.token ? { authorization: `Bearer ${options.token}` } : {},
  });
}

const proToken = signToken({ sub: 'u-1', email: 'demo@jonathan.dev', plan: 'pro' });
const freeToken = signToken({ sub: 'u-2', email: 'free@jonathan.dev', plan: 'free' });

describe('API mock · autenticación', () => {
  it('devuelve el usuario con credenciales válidas', async () => {
    const { user } = await call<{ user: { email: string } }>('POST', '/auth/login', {
      body: { email: 'demo@jonathan.dev', password: 'demo1234' },
    });
    expect(user.email).toBe('demo@jonathan.dev');
  });

  it('rechaza credenciales incorrectas con un 400 y detalles por campo', async () => {
    await expect(
      call('POST', '/auth/login', { body: { email: 'demo@jonathan.dev', password: 'mala' } }),
    ).rejects.toBeInstanceOf(ApiError);

    try {
      await call('POST', '/auth/login', { body: { email: 'demo@jonathan.dev', password: 'mala' } });
    } catch (error) {
      expect((error as ApiError).status).toBe(400);
      expect((error as ApiError).details).toEqual([
        { field: 'password', message: 'Credenciales incorrectas' },
      ]);
    }
  });

  it('exige token para /auth/me', async () => {
    await expect(call('GET', '/auth/me')).rejects.toMatchObject({ status: 401 });
    const { user } = await call<{ user: { id: string } }>('GET', '/auth/me', { token: proToken });
    expect(user.id).toBe('u-1');
  });
});

describe('API mock · proyectos', () => {
  it('pagina los resultados y no incluye el cuerpo en el listado', async () => {
    const page = await call<{ items: Record<string, unknown>[]; total: number; pageSize: number }>(
      'GET',
      '/projects',
      { query: { page: '1', pageSize: '2' } },
    );
    expect(page.items).toHaveLength(2);
    expect(page.total).toBeGreaterThan(2);
    expect(page.items[0]).not.toHaveProperty('body');
  });

  it('filtra por plataforma', async () => {
    const page = await call<{ items: { platforms: string[] }[] }>('GET', '/projects', {
      query: { platform: 'tv' },
    });
    expect(page.items.length).toBeGreaterThan(0);
    for (const project of page.items) expect(project.platforms).toContain('tv');
  });

  it('devuelve 404 con un slug inexistente', async () => {
    await expect(call('GET', '/projects/no-existe')).rejects.toMatchObject({ status: 404 });
  });
});

describe('API mock · contenido premium', () => {
  it('recorta el cuerpo de un tutorial premium para el plan Free', async () => {
    const free = await call<{ locked: boolean; body: string }>(
      'GET',
      '/tutorials/turbomodule-desde-cero',
      { token: freeToken },
    );
    const pro = await call<{ locked: boolean; body: string }>(
      'GET',
      '/tutorials/turbomodule-desde-cero',
      { token: proToken },
    );

    expect(free.locked).toBe(true);
    expect(free.body).toContain('Este tutorial es **premium**');
    expect(free.body.length).toBeLessThan(pro.body.length / 2);
    expect(free.body).not.toContain('Codegen lee este archivo');
  });

  it('entrega el tutorial completo al plan Pro', async () => {
    const detail = await call<{ locked: boolean; body: string }>('GET', '/tutorials/turbomodule-desde-cero', {
      token: proToken,
    });
    expect(detail.locked).toBe(false);
    expect(detail.body).toContain('Codegen');
  });
});

describe('API mock · área de suscriptores', () => {
  it('bloquea el dashboard sin sesión', async () => {
    await expect(call('GET', '/dashboard')).rejects.toMatchObject({ status: 401 });
  });

  it('marca los cursos fuera de plan como bloqueados', async () => {
    const dashboard = await call<{ courses: { requiredPlan: string; locked: boolean }[] }>(
      'GET',
      '/dashboard',
      { token: freeToken },
    );
    const teamCourse = dashboard.courses.find((course) => course.requiredPlan === 'team');
    expect(teamCourse?.locked).toBe(true);
  });

  it('actualiza el progreso de un curso disponible', async () => {
    const before = await call<{ courses: { id: string; completedLessons: number }[] }>('GET', '/dashboard', {
      token: proToken,
    });
    const course = before.courses[0];

    const result = await call<{ completedLessons: number }>(
      'POST',
      `/dashboard/courses/${course.id}/progress`,
      { token: proToken, body: { delta: 1 } },
    );
    expect(result.completedLessons).toBe(course.completedLessons + 1);
  });

  it('impide descargar un recurso de un plan superior', async () => {
    await expect(
      call('POST', '/dashboard/resources/r-5/download', { token: proToken }),
    ).rejects.toMatchObject({ status: 403 });
  });
});

describe('API mock · formularios', () => {
  it('valida el formulario de contacto campo a campo', async () => {
    await expect(
      call('POST', '/contact', { body: { name: '', email: 'no-es-un-correo', message: 'corto' } }),
    ).rejects.toMatchObject({ status: 400 });

    const ok = await call<{ ok: boolean }>('POST', '/contact', {
      body: { name: 'Ana', email: 'ana@example.com', message: 'Necesito una app de reservas.' },
    });
    expect(ok.ok).toBe(true);
  });
});
