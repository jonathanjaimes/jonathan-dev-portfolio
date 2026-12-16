import { Link } from 'react-router-dom';
import { ProgressBar } from '@/components/ui/Badges';
import { Spinner } from '@/components/ui/States';
import { Cover } from '@/components/ui/Cover';
import { formatDuration } from '@/lib/format';
import { cx } from '@/lib/cx';
import type { GatedCourse } from '@/types';

interface CoursesPanelProps {
  courses: GatedCourse[];
  pendingId: string | null;
  onProgress: (courseId: string, delta: number) => void;
}

export function CoursesPanel({ courses, pendingId, onProgress }: CoursesPanelProps) {
  return (
    <section aria-labelledby="cursos-title">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="cursos-title" className="text-xl">
            Tus cursos
          </h2>
          <p className="mt-1 text-sm text-mist-400">
            Marca lecciones conforme avanzas: el progreso se guarda en tu cuenta.
          </p>
        </div>
      </div>

      <ul className="mt-6 grid gap-5 lg:grid-cols-2">
        {courses.map((course) => {
          const complete = course.completedLessons >= course.lessons;
          return (
            <li key={course.id} className={cx('surface p-5', course.locked && 'opacity-70')}>
              <div className="flex gap-4">
                <Cover
                  cover={course.cover}
                  className="size-16 shrink-0 rounded-xl"
                  iconClassName="text-2xl"
                />

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-base leading-snug">{course.title}</h3>
                    {course.locked && (
                      <span className="badge shrink-0 border-amber-400/30 text-amber-300">🔒 {course.requiredPlan}</span>
                    )}
                    {!course.locked && complete && (
                      <span className="badge shrink-0 border-emerald-400/30 text-emerald-300">Completado</span>
                    )}
                  </div>

                  <p className="mt-1 text-xs text-mist-500">
                    {course.category} · {course.lessons} lecciones · {formatDuration(course.minutes)}
                  </p>

                  <p className="mt-2 text-sm leading-6 text-mist-400">{course.description}</p>

                  <ProgressBar
                    className="mt-4"
                    value={course.completedLessons}
                    max={course.lessons}
                    label={`${course.completedLessons} de ${course.lessons} lecciones`}
                  />

                  <div className="mt-4 flex flex-wrap gap-2">
                    {course.locked ? (
                      <Link to="/precios" className="btn-ghost px-3 py-2 text-xs">
                        Mejorar plan
                      </Link>
                    ) : (
                      <>
                        <button
                          type="button"
                          className="btn-primary px-3 py-2 text-xs"
                          onClick={() => onProgress(course.id, 1)}
                          disabled={complete || pendingId === course.id}
                        >
                          {pendingId === course.id ? <Spinner /> : 'Marcar lección hecha'}
                        </button>
                        <button
                          type="button"
                          className="btn-subtle px-3 py-2 text-xs"
                          onClick={() => onProgress(course.id, -1)}
                          disabled={course.completedLessons === 0 || pendingId === course.id}
                        >
                          Deshacer
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
