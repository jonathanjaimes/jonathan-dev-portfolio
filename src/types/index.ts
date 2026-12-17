/**
 * Modelo de dominio del portafolio.
 * Una sola fuente de verdad para la capa de datos (mock o API real).
 */

export type ID = string;

/** Portada de tarjetas y detalles: usa imágenes limpias sin fondos de color. */
export interface Cover {
  from: string;
  to: string;
  icon: string;
  image?: string;
  alt?: string;
}

export type Platform = 'ios' | 'android' | 'web' | 'tv' | 'watch';

export interface Metric {
  label: string;
  value: string;
}

export interface Project {
  id: ID;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  cover: Cover;
  stack: string[];
  platforms: Platform[];
  metrics: Metric[];
  year: number;
  client: string;
  role: string;
  status: 'shipped' | 'in-progress' | 'archived';
  featured: boolean;
  links: {
    repo?: string;
    store?: string;
    web?: string;
  };
  /** Caso de estudio en markdown. */
  body: string;
}

export type Level = 'principiante' | 'intermedio' | 'avanzado';

export interface Tutorial {
  id: ID;
  slug: string;
  title: string;
  excerpt: string;
  cover: Cover;
  level: Level;
  durationMin: number;
  tags: string[];
  publishedAt: string;
  updatedAt?: string;
  views: number;
  likes: number;
  videoUrl?: string;
  /** Los tutoriales premium sólo son visibles completos para suscriptores. */
  premium: boolean;
  body: string;
}

export interface Post {
  id: ID;
  slug: string;
  title: string;
  excerpt: string;
  cover: Cover;
  tags: string[];
  publishedAt: string;
  readingMin: number;
  likes: number;
  body: string;
}

export interface Testimonial {
  id: ID;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatarInitials: string;
}

export interface ExperienceItem {
  id: ID;
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface SkillGroup {
  id: ID;
  title: string;
  items: { name: string; level: number }[];
}

export interface SocialLink {
  label: string;
  url: string;
  icon: string;
}

export interface Profile {
  name: string;
  headline: string;
  role: string;
  location: string;
  availability: string;
  email: string;
  bio: string;
  longBio: string;
  stats: Metric[];
  socials: SocialLink[];
  skillGroups: SkillGroup[];
  experience: ExperienceItem[];
  testimonials: Testimonial[];
}

/* ------------------------------------------------------------------ */
/* Suscriptores                                                        */
/* ------------------------------------------------------------------ */

export type PlanId = 'free' | 'pro' | 'team';

export interface Plan {
  id: PlanId;
  name: string;
  price: number;
  interval: 'mes' | 'año';
  tagline: string;
  features: string[];
  highlighted?: boolean;
}

export interface Subscription {
  plan: PlanId;
  status: 'active' | 'trialing' | 'past_due' | 'canceled';
  renewsAt: string;
  seats: number;
  since: string;
}

export interface User {
  id: ID;
  name: string;
  email: string;
  initials: string;
  role: 'subscriber' | 'admin';
  joinedAt: string;
  subscription: Subscription;
}

export interface AuthSession {
  token: string;
  user: User;
}

/** Curso / ruta de aprendizaje exclusiva del área de suscriptores. */
export interface Course {
  id: ID;
  title: string;
  description: string;
  category: string;
  lessons: number;
  completedLessons: number;
  minutes: number;
  level: Level;
  cover: Cover;
  requiredPlan: PlanId;
}

export interface Resource {
  id: ID;
  title: string;
  kind: 'plantilla' | 'snippet' | 'ebook' | 'starter-kit';
  sizeLabel: string;
  updatedAt: string;
  downloads: number;
  requiredPlan: PlanId;
}

export interface Invoice {
  id: ID;
  date: string;
  amount: number;
  currency: string;
  status: 'paid' | 'open' | 'failed';
  plan: PlanId;
}

/** Curso con el filtro de plan ya aplicado para el usuario actual. */
export interface GatedCourse extends Course {
  locked: boolean;
}

/** Recurso con el filtro de plan ya aplicado para el usuario actual. */
export interface GatedResource extends Resource {
  locked: boolean;
}

export interface ActivityEvent {
  id: ID;
  date: string;
  label: string;
  detail: string;
  kind: 'tutorial' | 'curso' | 'descarga' | 'factura' | 'login';
}

export interface DashboardData {
  greeting: string;
  subscription: Subscription;
  courses: GatedCourse[];
  resources: GatedResource[];
  invoices: Invoice[];
  activity: ActivityEvent[];
  kpis: Metric[];
}

/* ------------------------------------------------------------------ */
/* Utilidades de API                                                   */
/* ------------------------------------------------------------------ */

export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

export interface Credentials {
  email: string;
  password: string;
}

export interface SignUpPayload extends Credentials {
  name: string;
  plan: PlanId;
}
