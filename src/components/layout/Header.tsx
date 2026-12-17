import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { cx } from '@/lib/cx';
import { useLocale } from '@/features/i18n/LocaleContext';

const navigation = [
  { to: '/', labelEs: 'Inicio', labelEn: 'Home', end: true },
  { to: '/proyectos', labelEs: 'Proyectos', labelEn: 'Projects' },
  { to: '/tutoriales', labelEs: 'Tutoriales', labelEn: 'Tutorials' },
  { to: '/blog', labelEs: 'Blog', labelEn: 'Blog' },
  { to: '/sobre-mi', labelEs: 'Sobre mí', labelEn: 'About' },
  { to: '/contacto', labelEs: 'Contacto', labelEn: 'Contact' },
];

export function Header() {
  const { locale, toggleLocale, t } = useLocale();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Cierra el menú móvil al cambiar de ruta
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={cx(
        'sticky top-0 z-50 border-b transition-colors',
        scrolled ? 'border-slate-200 bg-white/90 backdrop-blur-md' : 'border-transparent bg-transparent',
      )}
    >
      <div className="shell flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5 font-semibold text-mist-100" aria-label="Inicio">
          <span
            className="grid size-9 place-items-center rounded-xl bg-slate-900 text-sm font-bold text-white"
            aria-hidden="true"
          >
            JJ
          </span>
          <span className="hidden text-sm sm:block">
            jonathan<span className="text-react-400">.</span>dev
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegación principal">
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cx(
                  'rounded-lg px-3 py-2 text-sm font-medium transition',
                  isActive ? 'bg-slate-100 text-slate-900' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900',
                )
              }
            >
              {locale === 'en' ? item.labelEn : item.labelEs}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={toggleLocale}
            className="btn-subtle px-2.5 py-2 font-mono text-xs"
            aria-label={t('Switch language to English', 'Cambiar idioma a español')}
            title={t('Switch to English', 'Cambiar a español')}
          >
            {locale === 'es' ? 'EN' : 'ES'}
          </button>
          <a
            href="https://www.upwork.com/freelancers/~01baaaf5ea00d70988"
            target="_blank"
            rel="noreferrer noopener"
            className="btn-primary"
          >
            Upwork
          </a>
        </div>

        <button
          type="button"
          className="btn-ghost px-3 py-2 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? 'Cerrar menú' : 'Abrir menú'}</span>
          <span aria-hidden="true">{open ? '✕' : '☰'}</span>
        </button>
      </div>

      {open && (
        <div id="mobile-nav" className="border-t border-slate-200 bg-white/95 backdrop-blur-lg lg:hidden">
          <nav className="shell flex flex-col gap-1 py-4" aria-label="Navegación móvil">
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cx(
                    'rounded-lg px-3 py-2.5 text-sm font-medium',
                    isActive ? 'bg-slate-100 text-slate-900' : 'text-slate-600',
                  )
                }
              >
                {locale === 'en' ? item.labelEn : item.labelEs}
              </NavLink>
            ))}

            <div className="mt-3 flex flex-col gap-2 border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={toggleLocale}
                className="btn-subtle font-mono text-xs"
              >
                {locale === 'es' ? 'Switch to English (EN)' : 'Cambiar a Español (ES)'}
              </button>
              <a
                href="https://www.upwork.com/freelancers/~01baaaf5ea00d70988"
                target="_blank"
                rel="noreferrer noopener"
                className="btn-primary"
              >
                Upwork
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
