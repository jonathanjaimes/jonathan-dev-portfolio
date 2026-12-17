import { Link } from 'react-router-dom';
import { profile } from '@/data/profile';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { MarkdownContent } from '@/components/ui/MarkdownContent';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Avatar, ProgressBar, TagList } from '@/components/ui/Badges';
import { Cover } from '@/components/ui/Cover';

export function AboutPage() {
  useDocumentTitle('Sobre mí');

  return (
    <div className="pb-10">
      <section className="shell py-14">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-start">
          <div>
            <SectionHeading
              as="h1"
              eyebrow="Sobre mí"
              title={profile.headline}
              description={`${profile.role} · ${profile.location}`}
            />

            <div className="mt-8">
              <MarkdownContent content={profile.longBio} />
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link to="/contacto" className="btn-primary">
                Trabajemos juntos
              </Link>
              <a href={`mailto:${profile.email}`} className="btn-ghost">
                {profile.email}
              </a>
            </div>
          </div>

          <aside className="lg:sticky lg:top-24">
            <Cover
              cover={{
                from: '#f8fafc',
                to: '#f8fafc',
                icon: '',
                image: '/covers/architecture-nodes.svg',
                alt: 'Arquitectura Frontend y React Native',
              }}
              className="h-64 w-full rounded-2xl border border-slate-200"
              decorative={false}
            />

            <dl className="surface mt-6 grid grid-cols-2 gap-6 p-6">
              {profile.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-xs text-mist-500">{stat.label}</dt>
                  <dd className="mt-1 font-mono text-xl font-semibold text-mist-100">{stat.value}</dd>
                </div>
              ))}
            </dl>

            <div className="surface mt-4 p-6">
              <h2 className="text-sm font-semibold text-mist-100">Dónde encontrarme</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {profile.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="flex items-center justify-between text-mist-400 hover:text-react-400"
                    >
                      {social.label}
                      <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* ------------------------------ Skills ------------------------------ */}
      <section className="border-y border-slate-200 bg-slate-50/60 py-20">
        <div className="shell">
          <SectionHeading
            eyebrow="Stack"
            title="Con qué trabajo y a qué nivel"
            description="Niveles honestos: no soy experta en todo y prefiero decirlo antes de que lo descubras en una entrevista."
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {profile.skillGroups.map((group) => (
              <section key={group.id} className="card">
                <h3 className="text-base">{group.title}</h3>
                <ul className="mt-5 space-y-4">
                  {group.items.map((skill) => (
                    <li key={skill.name}>
                      <ProgressBar value={skill.level} max={100} label={skill.name} />
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------- Experiencia --------------------------- */}
      <section className="shell py-20">
        <SectionHeading
          eyebrow="Trayectoria"
          title="Dónde he trabajado"
          description="Ocho años entre freelance, estudio de producto y liderazgo técnico in-house."
        />

        <ol className="mt-12 space-y-8">
          {profile.experience.map((job) => (
            <li key={job.id} className="relative border-l border-slate-200 pl-8">
              <span
                className="absolute top-1.5 -left-[7px] size-3.5 rounded-full border-2 border-ink-950 bg-react-400"
                aria-hidden="true"
              />
              <div className="surface p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg">
                    {job.role} · <span className="text-react-400">{job.company}</span>
                  </h3>
                  <p className="font-mono text-xs text-mist-500">{job.period}</p>
                </div>
                <p className="mt-1 text-xs text-mist-500">{job.location}</p>
                <p className="mt-4 text-sm leading-6 text-mist-400">{job.summary}</p>

                <ul className="mt-4 space-y-2 text-sm text-mist-300">
                  {job.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-2.5">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-react-400" aria-hidden="true" />
                      {highlight}
                    </li>
                  ))}
                </ul>

                <div className="mt-5">
                  <TagList tags={job.stack} />
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* --------------------------- Testimonios ---------------------------- */}
      <section className="border-y border-slate-200 bg-slate-50/60 py-20">
        <div className="shell">
          <SectionHeading eyebrow="Referencias" title="Quienes han trabajado conmigo" align="center" />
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

      <section className="shell py-20">
        <div className="surface flex flex-col items-start gap-5 p-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl">¿Tienes una app que necesita manos expertas?</h2>
            <p className="mt-2 max-w-xl text-sm text-mist-400">
              Acepto un número limitado de proyectos al trimestre para poder implicarme de verdad.
            </p>
          </div>
          <Link to="/contacto" className="btn-primary shrink-0">
            Hablemos
          </Link>
        </div>
      </section>
    </div>
  );
}
