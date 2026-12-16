import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import * as api from '@/api';
import { profile } from '@/data/profile';
import { Spinner } from '@/components/ui/States';

const columns = [
  {
    title: 'Navegación',
    links: [
      { to: '/proyectos', label: 'Proyectos' },
      { to: '/tutoriales', label: 'Tutoriales' },
      { to: '/blog', label: 'Blog' },
      { to: '/sobre-mi', label: 'Sobre mí' },
    ],
  },
  {
    title: 'Suscriptores',
    links: [
      { to: '/precios', label: 'Planes' },
      { to: '/login', label: 'Iniciar sesión' },
      { to: '/registro', label: 'Crear cuenta' },
      { to: '/dashboard', label: 'Mi dashboard' },
    ],
  },
];

export function Footer() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<{ kind: 'idle' | 'loading' | 'ok' | 'error'; message?: string }>({
    kind: 'idle',
  });

  async function handleSubscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState({ kind: 'loading' });
    try {
      const response = await api.subscribeNewsletter({ email });
      setState({ kind: 'ok', message: response.message });
      setEmail('');
    } catch (error) {
      setState({ kind: 'error', message: api.toApiError(error).message });
    }
  }

  return (
    <footer className="mt-24 border-t border-white/10 bg-ink-950/60">
      <div className="shell grid gap-10 py-14 lg:grid-cols-[1.4fr_1fr_1fr_1.6fr]">
        <div>
          <Link to="/" className="flex items-center gap-2.5 font-semibold text-mist-100">
            <span
              className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-react-400 to-violet-accent text-sm font-bold text-ink-950"
              aria-hidden="true"
            >
              JJ
            </span>
            jonathan<span className="text-react-400">.</span>dev
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-6 text-mist-400">
            Desarrollo frontend y móvil con React.js, React Native y TypeScript. Arquitectura
            escalable, rendimiento real y pruebas automatizadas en producción.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {profile.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="badge hover:border-react-400/40 hover:text-react-400"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="mb-4 text-xs font-semibold tracking-[0.18em] text-mist-100 uppercase">
              {column.title}
            </h2>
            <ul className="space-y-2.5 text-sm">
              {column.links.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-mist-400 hover:text-react-400">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div>
          <h2 className="mb-4 text-xs font-semibold tracking-[0.18em] text-mist-100 uppercase">
            Newsletter
          </h2>
          <p className="text-sm text-mist-400">
            Un correo al mes con lo que he aprendido. Sin spam, cancelable en un clic.
          </p>
          <form className="mt-4 flex gap-2" onSubmit={handleSubscribe}>
            <label className="sr-only" htmlFor="newsletter-email">
              Correo electrónico para la newsletter
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="tu@correo.com"
              className="input"
            />
            <button type="submit" className="btn-primary shrink-0" disabled={state.kind === 'loading'}>
              {state.kind === 'loading' ? <Spinner /> : 'Apuntarme'}
            </button>
          </form>
          {state.message && (
            <p
              className={state.kind === 'ok' ? 'mt-2 text-xs text-emerald-400' : 'field-error'}
              role={state.kind === 'error' ? 'alert' : 'status'}
            >
              {state.message}
            </p>
          )}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="shell flex flex-col items-center justify-between gap-3 py-6 text-xs text-mist-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Jonathan Jaimes. Todos los derechos reservados.</p>
          <p className="flex items-center gap-2">
            Hecho con React + TypeScript + Vite
            <span className="badge border-react-400/30 text-react-400">demo</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
