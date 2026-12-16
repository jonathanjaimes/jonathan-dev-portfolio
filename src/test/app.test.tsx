import { describe, expect, it } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from '@/App';

function renderAt(path: string) {
  window.history.pushState({}, '', path);
  return render(<App />);
}

const wait = { timeout: 5000 };

describe('Navegación y rutas', () => {
  it('muestra la portada con el titular y los proyectos destacados', async () => {
    renderAt('/');

    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
    expect(await screen.findByText('Pulse Mobility', undefined, wait)).toBeInTheDocument();
    expect(screen.getByText(/Proyectos en producción/i)).toBeInTheDocument();
  });

  it('redirige /dashboard a /login cuando no hay sesión', async () => {
    renderAt('/dashboard');

    expect(await screen.findByRole('heading', { name: /entra a tu dashboard/i }, wait)).toBeInTheDocument();
    expect(window.location.pathname).toBe('/login');
  });

  it('renderiza la portada de 404 en una ruta desconocida', async () => {
    renderAt('/ruta-que-no-existe');

    expect(await screen.findByText('404', undefined, wait)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /esta pantalla no existe/i })).toBeInTheDocument();
  });
});

describe('Listado de proyectos', () => {
  it('filtra por término de búsqueda', async () => {
    const user = userEvent.setup();
    renderAt('/proyectos');

    expect(await screen.findByText('Wompi — Fintech Web & Mobile', undefined, wait)).toBeInTheDocument();
    expect(screen.getByText('Kumo Mobile — Native Android Bridge')).toBeInTheDocument();

    await user.type(screen.getByLabelText(/buscar proyectos/i), 'Kumo');

    await waitFor(
      () => expect(screen.queryByText('Wompi — Fintech Web & Mobile')).not.toBeInTheDocument(),
      { timeout: 5000 },
    );
    expect(screen.getByText('Kumo Mobile — Native Android Bridge')).toBeInTheDocument();
  });
});

describe('Login y área privada', () => {
  it('permite entrar con una cuenta de demostración y ver el dashboard', async () => {
    const user = userEvent.setup();
    renderAt('/login');

    await user.click(await screen.findByRole('button', { name: /demo@jonathan\.dev/i }, wait));
    await user.click(screen.getByRole('button', { name: /^entrar$/i }));

    expect(await screen.findByText('Lecciones completadas', undefined, wait)).toBeInTheDocument();
    expect(window.location.pathname).toBe('/dashboard');
    expect(screen.getAllByText(/Plan Pro/i).length).toBeGreaterThan(0);
  });

  it('muestra un error legible con credenciales incorrectas', async () => {
    const user = userEvent.setup();
    renderAt('/login');

    await user.type(screen.getByLabelText(/^correo electrónico$/i), 'demo@jonathan.dev');
    await user.type(screen.getByLabelText(/^contraseña$/i), 'incorrecta');
    await user.click(screen.getByRole('button', { name: /^entrar$/i }));

    const alerts = await screen.findAllByRole('alert', undefined, wait);
    expect(alerts.some((alert) => /credenciales incorrectas/i.test(alert.textContent ?? ''))).toBe(true);
    expect(window.location.pathname).toBe('/login');
  });
});

describe('Contenido premium', () => {
  it('muestra el muro de pago en un tutorial premium sin sesión', async () => {
    renderAt('/tutoriales/turbomodule-desde-cero');

    expect(await screen.findByText(/aquí se corta la vista previa/i, undefined, wait)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /ver planes/i })).toBeInTheDocument();
  });

  it('muestra el tutorial completo para una sesión Pro', async () => {
    const user = userEvent.setup();
    renderAt('/login');

    await user.click(await screen.findByRole('button', { name: /demo@jonathan\.dev/i }, wait));
    await user.click(screen.getByRole('button', { name: /^entrar$/i }));
    await screen.findByText('Lecciones completadas', undefined, wait);

    await user.click(screen.getAllByRole('link', { name: 'Tutoriales' })[0]);
    await user.click(
      await screen.findByRole(
        'link',
        { name: /tu primer turbomodule desde cero/i },
        wait,
      ),
    );

    expect(await screen.findByText(/los errores que vas a cometer/i, undefined, wait)).toBeInTheDocument();
    expect(screen.queryByText(/aquí se corta la vista previa/i)).not.toBeInTheDocument();
  });
});
