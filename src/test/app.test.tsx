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

describe('Tutoriales abiertos', () => {
  it('muestra el contenido completo del tutorial sin muro de pago', async () => {
    renderAt('/tutoriales/turbomodule-desde-cero');

    expect(await screen.findByText(/los errores que vas a cometer/i, undefined, wait)).toBeInTheDocument();
    expect(screen.queryByText(/aquí se corta la vista previa/i)).not.toBeInTheDocument();
  });
});
