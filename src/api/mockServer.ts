import { ApiError } from './errors';
import { decodeToken } from './token';
import { courses, demoAccounts, invoices, resources, activity } from '@/data/subscribers';
import { plans, profile } from '@/data/profile';
import { posts } from '@/data/posts';
import { projects } from '@/data/projects';
import { tutorials } from '@/data/tutorials';
import type {
  PostDetail,
  PostListItem,
  ProjectDetail,
  ProjectListItem,
  QueryParams,
  TutorialDetail,
  TutorialListItem,
} from './contracts';
import type { DashboardData, PlanId, User } from '@/types';

/**
 * Servidor mock.
 *
 * Implementa el mismo contrato que un backend REST real (`/api/...`), de forma
 * que cambiar `VITE_API_URL` para apuntar a un backend de verdad no requiere
 * tocar ni una línea de los componentes.
 */

type PlanRank = Record<PlanId, number>;
const planRank: PlanRank = { free: 0, pro: 1, team: 2 };

export interface HandlerContext {
  params: Record<string, string>;
  query: URLSearchParams;
  body: unknown;
  user: User | null;
  headers: Record<string, string>;
}

type Handler = (ctx: HandlerContext) => unknown;

interface Route {
  method: string;
  pattern: RegExp;
  keys: string[];
  handler: Handler;
}

const routes: Route[] = [];

function route(method: string, path: string, handler: Handler): void {
  const keys: string[] = [];
  const pattern = new RegExp(
    `^${path
      .split('/')
      .map((segment) => {
        if (segment.startsWith(':')) {
          keys.push(segment.slice(1));
          return '([^/]+)';
        }
        return segment.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      })
      .join('/')}$`,
  );
  routes.push({ method, pattern, keys, handler });
}

/* ------------------------------------------------------------------ */
/* Utilidades                                                          */
/* ------------------------------------------------------------------ */

function stripBody<T extends { body: string }>(item: T): Omit<T, 'body'> {
  const { body: _body, ...rest } = item;
  return rest;
}

function paginate<T>(items: T[], query: URLSearchParams) {
  const page = Math.max(1, Number(query.get('page') ?? 1));
  const pageSize = Math.min(50, Math.max(1, Number(query.get('pageSize') ?? 9)));
  const start = (page - 1) * pageSize;
  const slice = items.slice(start, start + pageSize);
  return { items: slice, total: items.length, page, pageSize, hasMore: start + slice.length < items.length };
}

function matches(haystack: string[], needle?: string | null): boolean {
  if (!needle) return true;
  const target = needle.toLowerCase();
  return haystack.some((value) => value.toLowerCase() === target);
}

function textMatches(values: (string | undefined)[], q?: string | null): boolean {
  if (!q) return true;
  const target = q.toLowerCase().trim();
  if (!target) return true;
  return values.some((value) => value?.toLowerCase().includes(target));
}

function rank(plan: PlanId): number {
  return planRank[plan] ?? 0;
}

function requireUser(ctx: HandlerContext): User {
  if (!ctx.user) throw ApiError.unauthorized();
  return ctx.user;
}

/** Recorta el markdown de un tutorial premium dejando sólo la introducción. */
function previewOf(markdown: string): string {
  const lines = markdown.split('\n');
  const headlines: number[] = [];
  lines.forEach((line, index) => {
    if (/^##\s/.test(line)) headlines.push(index);
  });

  const nextSection = headlines.length > 1 ? (headlines[1] ?? lines.length) : lines.length;
  const cut = Math.min(nextSection, 34);
  const excerpt = lines.slice(0, cut).join('\n').trim();

  return `${excerpt}\n\n---\n\n> Este tutorial es **premium**. Suscríbete al plan Pro para leer el resto, descargar el código fuente y acceder al repositorio completo.`;
}

function findUserFromHeaders(headers: Record<string, string>): User | null {
  const raw = headers.authorization ?? headers.Authorization;
  if (!raw?.startsWith('Bearer ')) return null;
  const payload = decodeToken(raw.slice(7));
  if (!payload) return null;
  const account = demoAccounts.find((account) => account.id === payload.sub);
  if (!account) return null;
  const { password: _password, ...user } = account;
  return user;
}

function publicUser(account: (typeof demoAccounts)[number]): User {
  const { password: _password, ...user } = account;
  return user;
}

/* ------------------------------------------------------------------ */
/* Salud                                                               */
/* ------------------------------------------------------------------ */

route('GET', '/health', () => ({ status: 'ok', mode: 'mock', at: new Date().toISOString() }));

/* ------------------------------------------------------------------ */
/* Perfil                                                              */
/* ------------------------------------------------------------------ */

route('GET', '/profile', () => profile);
route('GET', '/plans', () => plans);

/* ------------------------------------------------------------------ */
/* Auth                                                                */
/* ------------------------------------------------------------------ */

route('POST', '/auth/login', ({ body }) => {
  const { email, password } = (body ?? {}) as { email?: string; password?: string };
  if (!email || !password) throw ApiError.badRequest('Introduce tu correo y tu contraseña.');
  const account = demoAccounts.find(
    (candidate) => candidate.email.toLowerCase() === email.trim().toLowerCase(),
  );
  if (!account || account.password !== password) {
    throw ApiError.badRequest('Credenciales incorrectas. Revisa el correo y la contraseña.', [
      { field: 'password', message: 'Credenciales incorrectas' },
    ]);
  }
  const user = publicUser(account);
  return { user };
});

route('POST', '/auth/register', ({ body }) => {
  const { name, email, password, plan } = (body ?? {}) as {
    name?: string;
    email?: string;
    password?: string;
    plan?: PlanId;
  };
  if (!name || !email || !password) throw ApiError.badRequest('Faltan campos obligatorios.');
  if (password.length < 8) throw ApiError.badRequest('La contraseña debe tener al menos 8 caracteres.');
  const exists = demoAccounts.some((candidate) => candidate.email.toLowerCase() === email.toLowerCase());
  if (exists) throw ApiError.badRequest('Ese correo ya está registrado.', [
    { field: 'email', message: 'Correo ya registrado' },
  ]);
  const account = {
    id: `u-${Date.now()}`,
    name,
    email: email.toLowerCase(),
    password,
    initials: name
      .split(' ')
      .map((part) => part[0]?.toUpperCase() ?? '')
      .slice(0, 2)
      .join(''),
    role: 'subscriber' as const,
    joinedAt: new Date().toISOString().slice(0, 10),
    subscription: {
      plan: plan ?? 'free',
      status: planRank[plan ?? 'free'] > 0 ? ('trialing' as const) : ('active' as const),
      renewsAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30).toISOString().slice(0, 10),
      seats: plan === 'team' ? 5 : 1,
      since: new Date().toISOString().slice(0, 10),
    },
  };
  demoAccounts.push(account);
  return { user: publicUser(account) };
});

route('GET', '/auth/me', (ctx) => ({ user: requireUser(ctx) }));

route('POST', '/auth/logout', () => ({ ok: true }));

/* ------------------------------------------------------------------ */
/* Proyectos                                                           */
/* ------------------------------------------------------------------ */

route('GET', '/projects', ({ query }) => {
  const q = query.get('q');
  const platform = query.get('platform');
  const featured = query.get('featured');
  const sort = query.get('sort') ?? 'recent';

  let list = projects.filter(
    (project) =>
      textMatches([project.title, project.tagline, project.description, ...project.stack], q) &&
      matches(project.platforms, platform) &&
      (featured === null || featured === 'false' ? true : project.featured === (featured === 'true')),
  );

  list = [...list].sort((a, b) => {
    if (sort === 'az') return a.title.localeCompare(b.title);
    return b.year - a.year;
  });

  const page = paginate(list, query);
  return {
    ...page,
    items: page.items.map((project) => stripBody(project) satisfies ProjectListItem),
  };
});

route('GET', '/projects/:slug', ({ params }) => {
  const project = projects.find((item) => item.slug === params.slug);
  if (!project) throw ApiError.notFound('Ese proyecto no existe.');
  return project satisfies ProjectDetail;
});

/* ------------------------------------------------------------------ */
/* Tutoriales                                                          */
/* ------------------------------------------------------------------ */

route('GET', '/tutorials', ({ query }) => {
  const q = query.get('q');
  const level = query.get('level');
  const tag = query.get('tag');
  const plan = query.get('plan');
  const sort = query.get('sort') ?? 'recent';

  let list = tutorials.filter(
    (tutorial) =>
      textMatches([tutorial.title, tutorial.excerpt, ...tutorial.tags], q) &&
      (!level || level === 'todos' || tutorial.level === level) &&
      matches(tutorial.tags, tag) &&
      (!plan || plan === 'todos' || (plan === 'premium' ? tutorial.premium : !tutorial.premium)),
  );

  list = [...list].sort((a, b) => {
    if (sort === 'popular') return b.views - a.views;
    if (sort === 'az') return a.title.localeCompare(b.title);
    return b.publishedAt.localeCompare(a.publishedAt);
  });

  const page = paginate(list, query);
  return {
    ...page,
    items: page.items.map((tutorial) => stripBody(tutorial) satisfies TutorialListItem),
    tags: Array.from(new Set(tutorials.flatMap((tutorial) => tutorial.tags))).sort(),
    totalAll: tutorials.length,
  };
});

route('GET', '/tutorials/:slug', (ctx) => {
  const tutorial = tutorials.find((item) => item.slug === ctx.params.slug);
  if (!tutorial) throw ApiError.notFound('Ese tutorial no existe.');

  const userPlan: PlanId = ctx.user?.subscription.plan ?? 'free';
  const needs: PlanId = tutorial.premium ? 'pro' : 'free';
  const locked = tutorial.premium && rank(userPlan) < rank(needs);

  const detail: TutorialDetail = {
    ...stripBody(tutorial),
    body: locked ? previewOf(tutorial.body) : tutorial.body,
    locked,
    requiredPlan: locked ? needs : undefined,
  };
  return detail;
});

/* ------------------------------------------------------------------ */
/* Blog                                                                */
/* ------------------------------------------------------------------ */

route('GET', '/posts', ({ query }) => {
  const q = query.get('q');
  const tag = query.get('tag');
  const sort = query.get('sort') ?? 'recent';

  let list = posts.filter(
    (post) => textMatches([post.title, post.excerpt, ...post.tags], q) && matches(post.tags, tag),
  );

  list = [...list].sort((a, b) => {
    if (sort === 'popular') return b.likes - a.likes;
    if (sort === 'az') return a.title.localeCompare(b.title);
    return b.publishedAt.localeCompare(a.publishedAt);
  });

  const page = paginate(list, query);
  return {
    ...page,
    items: page.items.map((post) => stripBody(post) satisfies PostListItem),
    tags: Array.from(new Set(posts.flatMap((post) => post.tags))).sort(),
    totalAll: posts.length,
  };
});

route('GET', '/posts/:slug', ({ params }) => {
  const post = posts.find((item) => item.slug === params.slug);
  if (!post) throw ApiError.notFound('Ese artículo no existe.');
  const related = posts
    .filter((item) => item.slug !== post.slug && item.tags.some((tag) => post.tags.includes(tag)))
    .slice(0, 3)
    .map(stripBody);
  return { ...post, related } satisfies PostDetail & { related: PostListItem[] };
});

/* ------------------------------------------------------------------ */
/* Área de suscriptores                                                */
/* ------------------------------------------------------------------ */

function buildDashboard(user: User): DashboardData {
  const userRank = rank(user.subscription.plan);
  const gatedCourses = courses.map((course) => ({
    ...course,
    locked: rank(course.requiredPlan) > userRank,
    // Un plan superior ve el progreso de otro curso como no iniciado
    completedLessons: rank(course.requiredPlan) > userRank ? 0 : course.completedLessons,
  }));
  const gatedResources = resources.map((resource) => ({
    ...resource,
    locked: rank(resource.requiredPlan) > userRank,
  }));

  const completed = gatedCourses.reduce((sum, course) => sum + course.completedLessons, 0);
  const totalLessons = gatedCourses
    .filter((course) => !course.locked)
    .reduce((sum, course) => sum + course.lessons, 0);
  const minutes = gatedCourses.reduce(
    (sum, course) => sum + Math.round((course.minutes * course.completedLessons) / course.lessons),
    0,
  );

  const hour = new Date().getHours();
  const salutation = hour < 12 ? 'Buenos días' : hour < 20 ? 'Buenas tardes' : 'Buenas noches';

  return {
    greeting: `${salutation}, ${user.name.split(' ')[0]}`,
    subscription: user.subscription,
    courses: gatedCourses,
    resources: gatedResources,
    invoices,
    activity,
    kpis: [
      { label: 'Lecciones completadas', value: `${completed}` },
      { label: 'Progreso del plan', value: `${totalLessons ? Math.round((completed / totalLessons) * 100) : 0}%` },
      { label: 'Minutos estudiados', value: `${minutes}` },
      { label: 'Recursos disponibles', value: `${gatedResources.filter((r) => !r.locked).length}` },
    ],
  };
}

route('GET', '/dashboard', (ctx) => buildDashboard(requireUser(ctx)));

route('POST', '/dashboard/courses/:id/progress', (ctx) => {
  const user = requireUser(ctx);
  const course = courses.find((item) => item.id === ctx.params.id);
  if (!course) throw ApiError.notFound('Ese curso no existe.');
  if (rank(course.requiredPlan) > rank(user.subscription.plan)) {
    throw ApiError.forbidden('Necesitas un plan superior para seguir este curso.');
  }
  const { delta } = (ctx.body ?? {}) as { delta?: number };
  if (typeof delta !== 'number' || Number.isNaN(delta)) {
    throw ApiError.badRequest('El campo "delta" es obligatorio y debe ser numérico.');
  }
  course.completedLessons = Math.max(0, Math.min(course.lessons, course.completedLessons + delta));
  return { ok: true, completedLessons: course.completedLessons, lessons: course.lessons };
});

route('POST', '/dashboard/resources/:id/download', (ctx) => {
  const user = requireUser(ctx);
  const resource = resources.find((item) => item.id === ctx.params.id);
  if (!resource) throw ApiError.notFound('Ese recurso no existe.');
  if (rank(resource.requiredPlan) > rank(user.subscription.plan)) {
    throw ApiError.forbidden('Este recurso pertenece a un plan superior.');
  }
  resource.downloads += 1;
  return { ok: true, downloads: resource.downloads, url: `https://example.com/download/${resource.id}.zip` };
});

route('POST', '/dashboard/plan', (ctx) => {
  const user = requireUser(ctx);
  const { plan } = (ctx.body ?? {}) as { plan?: PlanId };
  if (!plan) throw ApiError.badRequest('Falta el plan de destino.');
  const account = demoAccounts.find((candidate) => candidate.id === user.id);
  if (!account) throw ApiError.notFound('Usuario no encontrado.');
  account.subscription = {
    ...account.subscription,
    plan,
    status: plan === 'free' ? 'canceled' : 'active',
    seats: plan === 'team' ? 5 : 1,
  };
  return { user: publicUser(account) };
});

/* ------------------------------------------------------------------ */
/* Contacto y newsletter                                               */
/* ------------------------------------------------------------------ */

route('POST', '/contact', ({ body }) => {
  const { name, email, message } = (body ?? {}) as Record<string, string | undefined>;
  const errors: { field: string; message: string }[] = [];
  if (!name?.trim()) errors.push({ field: 'name', message: 'El nombre es obligatorio' });
  if (!email?.includes('@')) errors.push({ field: 'email', message: 'El correo no es válido' });
  if (!message || message.trim().length < 12) {
    errors.push({ field: 'message', message: 'Cuéntame algo un poco más largo (12 caracteres mínimo)' });
  }
  if (errors.length) throw ApiError.badRequest('Revisa los campos marcados.', errors);
  return { ok: true, message: `Gracias ${name}, te responderé en menos de 48 horas.` };
});

route('POST', '/newsletter', ({ body }) => {
  const { email } = (body ?? {}) as { email?: string };
  if (!email?.includes('@')) throw ApiError.badRequest('Ese correo no parece válido.');
  return { ok: true, message: 'Apuntada. Un correo al mes, sin ruido.' };
});

/* ------------------------------------------------------------------ */
/* Despachador                                                         */
/* ------------------------------------------------------------------ */

export interface MockRequest {
  method: string;
  path: string;
  query: URLSearchParams;
  body: unknown;
  headers: Record<string, string>;
}

const LATENCY_MIN = 120;
const LATENCY_MAX = 380;

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function handleMockRequest<T>(request: MockRequest): Promise<T> {
  await sleep(LATENCY_MIN + Math.random() * (LATENCY_MAX - LATENCY_MIN));

  for (const candidate of routes) {
    if (candidate.method !== request.method) continue;
    const match = candidate.pattern.exec(request.path);
    if (!match) continue;

    const params: Record<string, string> = {};
    candidate.keys.forEach((key, index) => {
      params[key] = decodeURIComponent(match[index + 1] ?? '');
    });

    const user = findUserFromHeaders(request.headers);
    return candidate.handler({ ...request, params, user }) as T;
  }

  throw ApiError.notFound(`Ruta no implementada: ${request.method} ${request.path}`);
}

export type { QueryParams };
