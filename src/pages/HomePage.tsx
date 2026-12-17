import { Link } from 'react-router-dom';
import * as api from '@/api';
import { useAsync } from '@/hooks/useAsync';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { profile } from '@/data/profile';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { TutorialCard } from '@/components/cards/TutorialCard';
import { PostCard } from '@/components/cards/PostCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Avatar } from '@/components/ui/Badges';
import { ErrorState, SkeletonGrid } from '@/components/ui/States';
import { useLocale } from '@/features/i18n/LocaleContext';

const heroSnippet = `// features/checkout/hooks/useCheckout.ts
export function useCheckout() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (payload: OrderInput) => api.createOrder(payload),
    onSuccess: (order) => {
      queryClient.setQueryData(['order', order.id], order);
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });

  return { submit: mutation.mutate, ...mutation };
}`;

export function HomePage() {
  useDocumentTitle();
  const { locale, t } = useLocale();

  const headline =
    locale === 'en'
      ? 'I build mobile & web apps that scale in production.'
      : profile.headline;
  const availability =
    locale === 'en' ? 'Available for freelance projects · 30+ hrs/week' : profile.availability;
  const bio =
    locale === 'en'
      ? 'Senior Frontend & Mobile Developer with 5+ years in React.js, React Native, and TypeScript. Focused on measurable performance, Android native bridges (Kotlin/Java), and Jest-tested architecture.'
      : profile.bio;

  const featured = useAsync(
    (signal) => api.fetchProjects({ featured: true, pageSize: 3 }, signal),
    [],
  );
  const tutorials = useAsync(
    (signal) => api.fetchTutorials({ sort: 'recent', pageSize: 3 }, signal),
    [],
  );
  const posts = useAsync((signal) => api.fetchPosts({ sort: 'recent', pageSize: 3 }, signal), []);

  return (
    <>
      {/* ------------------------------- Hero ------------------------------- */}
      <section className="shell pt-16 pb-20 sm:pt-24">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
          <div className="animate-rise">
            <p className="eyebrow flex items-center gap-2">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-2 animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>
              {availability}
            </p>

            <h1 className="mt-5 text-4xl leading-[1.1] sm:text-5xl lg:text-6xl">
              {headline.split(' ').slice(0, 3).join(' ')}{' '}
              <span className="bg-gradient-to-r from-react-400 to-violet-accent bg-clip-text text-transparent">
                {headline.split(' ').slice(3).join(' ')}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-mist-400">{bio}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/proyectos" className="btn-primary">
                {t('Ver proyectos', 'View projects')}
              </Link>
              <Link to="/tutoriales" className="btn-ghost">
                {t('Explorar tutoriales', 'Explore tutorials')}
              </Link>
              <Link to="/contacto" className="btn-subtle">
                {t('Hablemos de tu app', "Let's build your app")}
              </Link>
            </div>

            <dl className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {profile.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-xs text-mist-500">{stat.label}</dt>
                  <dd className="mt-1 font-mono text-2xl font-semibold text-mist-100">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="animate-rise">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 text-slate-100 shadow-sm">
              <div className="flex items-center gap-2 border-b border-slate-800 px-4 py-3">
                <span className="size-2.5 rounded-full bg-slate-700" aria-hidden="true" />
                <span className="size-2.5 rounded-full bg-slate-700" aria-hidden="true" />
                <span className="size-2.5 rounded-full bg-slate-700" aria-hidden="true" />
                <span className="ml-2 font-mono text-xs text-slate-400">useCheckout.ts</span>
              </div>
              <pre className="overflow-x-auto p-5 font-mono text-[0.78rem] leading-6 text-slate-200">
                <code>{heroSnippet}</code>
              </pre>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-4">
              {[
                { label: t('Tiempo de render', 'Render time'), value: '-30%' },
                { label: t('Errores en prod.', 'Prod. errors'), value: '-20%' },
                { label: t('Cobertura Jest', 'Jest coverage'), value: '75%+' },
              ].map((item) => (
                <div key={item.label} className="surface px-4 py-3 text-center">
                  <p className="font-mono text-lg font-semibold text-react-400">{item.value}</p>
                  <p className="mt-0.5 text-[0.7rem] text-mist-500">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------ Stack ------------------------------- */}
      <section className="border-y border-slate-200 bg-slate-50/60 py-6" aria-label="Tecnologías">
        <div className="flex overflow-hidden">
          <ul className="flex animate-marquee gap-10 pr-10 font-mono text-sm whitespace-nowrap text-mist-500">
            {[...profile.skillGroups.flatMap((group) => group.items.map((item) => item.name)), 'React Native', 'TypeScript', 'Reanimated 3', 'Expo EAS'].map(
              (skill, index) => (
                <li key={`${skill}-${index}`} className="flex items-center gap-10">
                  {skill}
                  <span className="text-react-400/40" aria-hidden="true">
                    ◆
                  </span>
                </li>
              ),
            )}
          </ul>
        </div>
      </section>

      {/* ---------------------------- Proyectos ----------------------------- */}
      <section className="shell py-20">
        <SectionHeading
          eyebrow={t('Portafolio', 'Portfolio')}
          title={t('Proyectos en producción', 'Production projects')}
          description={t(
            'Casos de estudio con el problema, las decisiones técnicas y los números medidos antes y después.',
            'Case studies covering the problem, architectural decisions, and measurable before/after metrics.',
          )}
          action={
            <Link to="/proyectos" className="btn-ghost">
              {t('Ver todos', 'View all')}
            </Link>
          }
        />

        <div className="mt-10">
          {featured.loading && <SkeletonGrid count={3} />}
          {featured.error && (
            <ErrorState message={featured.error.message} onRetry={featured.reload} />
          )}
          {featured.data && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featured.data.items.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ---------------------------- Tutoriales ---------------------------- */}
      <section className="border-y border-slate-200 bg-slate-50/60 py-20">
        <div className="shell">
          <SectionHeading
            eyebrow={t('Contenido propio', 'Technical writing')}
            title={t('Tutoriales que escribo para no repetirme', 'Guides written from production code')}
            description={t(
              'Guías largas, con código de producción y benchmarks reproducibles, abiertas para toda la comunidad.',
              'In-depth guides with production patterns, benchmarks, and practical architecture notes.',
            )}
            action={
              <Link to="/tutoriales" className="btn-ghost">
                {t('Ver todos', 'View all')}
              </Link>
            }
          />

          <div className="mt-10">
            {tutorials.loading && <SkeletonGrid count={3} />}
            {tutorials.error && (
              <ErrorState message={tutorials.error.message} onRetry={tutorials.reload} />
            )}
            {tutorials.data && (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {tutorials.data.items.map((tutorial) => (
                  <TutorialCard key={tutorial.id} tutorial={tutorial} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ------------------------------- Blog ------------------------------- */}
      <section className="shell py-20">
        <SectionHeading
          eyebrow="Blog"
          title="Opiniones, arquitectura y oficio"
          description="Lo que pienso sobre el ecosistema móvil, sin dogmas y con datos cuando los tengo."
          action={
            <Link to="/blog" className="btn-ghost">
              Leer el blog
            </Link>
          }
        />

        <div className="mt-10">
          {posts.loading && <SkeletonGrid count={3} />}
          {posts.error && <ErrorState message={posts.error.message} onRetry={posts.reload} />}
          {posts.data && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.data.items.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* --------------------------- Testimonios ---------------------------- */}
      <section className="border-y border-slate-200 bg-slate-50/60 py-20">
        <div className="shell">
          <SectionHeading
            eyebrow="Testimonios"
            title="Lo que dicen quienes han trabajado conmigo"
            align="center"
          />

          <ul className="mt-12 grid gap-6 lg:grid-cols-3">
            {profile.testimonials.map((testimonial) => (
              <li key={testimonial.id} className="surface flex flex-col p-6">
                <p className="flex-1 text-sm leading-7 text-mist-300 italic">“{testimonial.quote}”</p>
                <div className="mt-6 flex items-center gap-3 border-t border-slate-200 pt-5">
                  <Avatar initials={testimonial.avatarInitials} />
                  <div>
                    <p className="text-sm font-semibold text-mist-100">{testimonial.author}</p>
                    <p className="text-xs text-mist-500">
                      {testimonial.role} · {testimonial.company}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------- CTA -------------------------------- */}
      <section className="shell py-20">
        <div className="surface p-10 text-center sm:p-14">
          <p className="eyebrow">{t('Disponibilidad', 'Availability')}</p>
          <h2 className="mt-4 text-2xl sm:text-4xl">
            {t('¿Tienes una app o plataforma en React / React Native?', 'Building a React or React Native product?')}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-mist-400 sm:text-base">
            {t(
              'Disponible para proyectos freelance y colaboraciones a largo plazo con foco en arquitectura limpia, rendimiento y pruebas automatizadas.',
              'Available for freelance contracts and long-term collaborations focused on clean architecture, performance, and automated testing.',
            )}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="https://www.upwork.com/freelancers/~01baaaf5ea00d70988"
              target="_blank"
              rel="noreferrer noopener"
              className="btn-primary"
            >
              {t('Contratar en Upwork', 'Hire me on Upwork')}
            </a>
            <Link to="/contacto" className="btn-ghost">
              {t('Enviar mensaje', 'Send a message')}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
