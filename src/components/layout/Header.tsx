import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Avatar } from '@/components/ui/Badges';
import { cx } from '@/lib/cx';
import { useAuth } from '@/features/auth/useAuth';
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
  const { isAuthenticated, user, logout } = useAuth();
  const { locale, toggleLocale, t } = useLocale();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Cierra el menú móvil al cambiar de ruta
  useEffect(() => setOpen(false), [pathname]);

  async function handleLogout() {
    await logout();
    navigate('/');
  }

  return (
    <header
      className={cx(
        'sticky top-0 z-50 border-b transition-colors',
        scrolled ? 'border-white/10 bg-ink-950/85 backdrop-blur-lg' : 'border-transparent bg-transparent',
      )}
    >
      <div className="shell flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5 font-semibold text-mist-100" aria-label="Inicio">
          <span
            className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-react-400 to-violet-accent text-sm font-bold text-ink-950"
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
                  isActive ? 'bg-white/8 text-mist-100' : 'text-mist-400 hover:bg-white/6 hover:text-mist-100',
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
          {isAuthenticated && user ? (
            <>
              <Link to="/dashboard" className="btn-ghost px-3 py-2">
                <Avatar initials={user.initials} className="size-6 text-[0.6rem]" />
                Dashboard
              </Link>
              <button type="button" className="btn-subtle px-3 py-2" onClick={handleLogout}>
                {t('Salir', 'Sign out')}
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-subtle px-3 py-2">
                {t('Acceder', 'Sign in')}
              </Link>
              <Link to="/precios" className="btn-primary">
                {t('Suscribirme', 'Subscribe')}
              </Link>
            </>
          )}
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
        <div id="mobile-nav" className="border-t border-white/10 bg-ink-950/95 backdrop-blur-lg lg:hidden">
          <nav className="shell flex flex-col gap-1 py-4" aria-label="Navegación móvil">
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cx(
                    'rounded-lg px-3 py-2.5 text-sm font-medium',
                    isActive ? 'bg-white/8 text-mist-100' : 'text-mist-400',
                  )
                }
              >
                {locale === 'en' ? item.labelEn : item.labelEs}
              </NavLink>
            ))}

            <div className="mt-3 flex flex-col gap-2 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={toggleLocale}
                className="btn-subtle font-mono text-xs"
              >
                {locale === 'es' ? 'Switch to English (EN)' : 'Cambiar a Español (ES)'}
              </button>
              {isAuthenticated && user ? (
                <>
                  <Link to="/dashboard" className="btn-primary">
                    {t('Ir a mi dashboard', 'Go to dashboard')}
                  </Link>
                  <button type="button" className="btn-ghost" onClick={handleLogout}>
                    {t('Cerrar sesión', 'Sign out')}
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="btn-ghost">
                    {t('Acceder', 'Sign in')}
                  </Link>
                  <Link to="/precios" className="btn-primary">
                    {t('Ver planes', 'View plans')}
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
