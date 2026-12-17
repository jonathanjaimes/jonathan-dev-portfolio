import { Link } from 'react-router-dom';
import { Logo } from '@/components/ui/Logo';
import { profile } from '@/data/profile';
import { useLocale } from '@/features/i18n/LocaleContext';

export function Footer() {
  const { t } = useLocale();

  const links = [
    { to: '/proyectos', label: t('Proyectos', 'Projects') },
    { to: '/tutoriales', label: t('Tutoriales', 'Tutorials') },
    { to: '/blog', label: 'Blog' },
    { to: '/sobre-mi', label: t('Sobre mí', 'About') },
    { to: '/contacto', label: t('Contacto', 'Contact') },
  ];

  return (
    <footer className="mt-24 border-t border-slate-200 bg-slate-50/70">
      <div className="shell grid gap-10 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Link to="/" className="inline-flex items-center">
            <Logo showSubtitle />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-6 text-mist-400">
            {t(
              'Desarrollo frontend y móvil con React.js, React Native y TypeScript. Arquitectura limpia, rendimiento real y pruebas automatizadas.',
              'Frontend and mobile development with React.js, React Native, and TypeScript. Clean architecture, measurable performance, and automated testing.',
            )}
          </p>
        </div>

        <nav aria-label={t('Navegación', 'Navigation')}>
          <h2 className="mb-4 text-xs font-semibold tracking-[0.18em] text-mist-100 uppercase">
            {t('Navegación', 'Navigation')}
          </h2>
          <ul className="space-y-2.5 text-sm">
            {links.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-mist-400 hover:text-react-400">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 text-xs font-semibold tracking-[0.18em] text-mist-100 uppercase">
            {t('Perfiles', 'Profiles')}
          </h2>
          <ul className="space-y-2.5 text-sm">
            {profile.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-mist-400 hover:text-react-400"
                >
                  {social.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-200">
        <div className="shell flex flex-col items-center justify-between gap-3 py-6 text-xs text-mist-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Jonathan Jaimes.</p>
          <p>React · React Native · TypeScript</p>
        </div>
      </div>
    </footer>
  );
}
