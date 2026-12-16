import type { ActivityEvent, Course, Invoice, Resource, User } from '@/types';

/**
 * Usuarios de demostración del área privada.
 * En un backend real esto nunca estaría en el bundle: aquí sostiene el mock.
 */
export interface DemoAccount extends User {
  password: string;
}

export const demoAccounts: DemoAccount[] = [
  {
    id: 'u-1',
    name: 'Demo Suscriptor',
    email: 'demo@jonathan.dev',
    password: 'demo1234',
    initials: 'DS',
    role: 'subscriber',
    joinedAt: '2024-02-11',
    subscription: {
      plan: 'pro',
      status: 'active',
      renewsAt: '2025-07-11',
      seats: 1,
      since: '2024-02-11',
    },
  },
  {
    id: 'u-2',
    name: 'Nuevo Usuario',
    email: 'free@jonathan.dev',
    password: 'free1234',
    initials: 'NU',
    role: 'subscriber',
    joinedAt: '2025-05-30',
    subscription: {
      plan: 'free',
      status: 'active',
      renewsAt: '2025-06-30',
      seats: 1,
      since: '2025-05-30',
    },
  },
  {
    id: 'u-3',
    name: 'Equipo Acme',
    email: 'team@jonathan.dev',
    password: 'team1234',
    initials: 'EA',
    role: 'admin',
    joinedAt: '2023-09-01',
    subscription: {
      plan: 'team',
      status: 'active',
      renewsAt: '2025-09-01',
      seats: 5,
      since: '2023-09-01',
    },
  },
];

export const courses: Course[] = [
  {
    id: 'c-1',
    title: 'React Native de cero a producción',
    description:
      'El recorrido completo: entorno, navegación, estado, publicación en stores y observabilidad.',
    category: 'Fundamentos',
    lessons: 42,
    completedLessons: 38,
    minutes: 640,
    level: 'principiante',
    cover: { from: '#61dafb', to: '#3b82f6', icon: '🚀' },
    requiredPlan: 'free',
  },
  {
    id: 'c-2',
    title: 'Rendimiento móvil medido',
    description:
      'Perfilar, encontrar el cuello de botella y mejorarlo con números antes y después.',
    category: 'Rendimiento',
    lessons: 28,
    completedLessons: 19,
    minutes: 420,
    level: 'avanzado',
    cover: { from: '#f59e0b', to: '#ef4444', icon: '⚡' },
    requiredPlan: 'pro',
  },
  {
    id: 'c-3',
    title: 'Animaciones con Reanimated 3',
    description:
      'Worklets, gestos y transiciones compartidas que corren en el hilo de UI.',
    category: 'UI',
    lessons: 24,
    completedLessons: 24,
    minutes: 310,
    level: 'intermedio',
    cover: { from: '#a855f7', to: '#ec4899', icon: '🎞️' },
    requiredPlan: 'pro',
  },
  {
    id: 'c-4',
    title: 'La New Architecture en la práctica',
    description:
      'Fabric, TurboModules, JSI y cómo migrar una app en producción sin congelar releases.',
    category: 'Arquitectura',
    lessons: 31,
    completedLessons: 4,
    minutes: 480,
    level: 'avanzado',
    cover: { from: '#14b8a6', to: '#6366f1', icon: '🏗️' },
    requiredPlan: 'team',
  },
  {
    id: 'c-5',
    title: 'CI/CD para apps móviles',
    description:
      'GitHub Actions, Fastlane, versionado automático, firma y publicación sin dolor.',
    category: 'DevOps',
    lessons: 18,
    completedLessons: 0,
    minutes: 240,
    level: 'intermedio',
    cover: { from: '#84cc16', to: '#0ea5e9', icon: '🔁' },
    requiredPlan: 'pro',
  },
];

export const resources: Resource[] = [
  {
    id: 'r-1',
    title: 'Starter kit Expo + TypeScript + TanStack Query',
    kind: 'starter-kit',
    sizeLabel: '2.4 MB',
    updatedAt: '2025-05-12',
    downloads: 3120,
    requiredPlan: 'free',
  },
  {
    id: 'r-2',
    title: 'Plantilla de CI para GitHub Actions (iOS + Android)',
    kind: 'plantilla',
    sizeLabel: '48 KB',
    updatedAt: '2025-04-30',
    downloads: 1874,
    requiredPlan: 'pro',
  },
  {
    id: 'r-3',
    title: 'Colección de 40 snippets de Reanimated 3',
    kind: 'snippet',
    sizeLabel: '120 KB',
    updatedAt: '2025-05-19',
    downloads: 2455,
    requiredPlan: 'pro',
  },
  {
    id: 'r-4',
    title: 'Ebook: Arquitectura de apps React Native',
    kind: 'ebook',
    sizeLabel: '8.1 MB',
    updatedAt: '2025-03-08',
    downloads: 4032,
    requiredPlan: 'pro',
  },
  {
    id: 'r-5',
    title: 'Plantilla de monorepo con Expo + Vite',
    kind: 'starter-kit',
    sizeLabel: '3.7 MB',
    updatedAt: '2025-02-20',
    downloads: 990,
    requiredPlan: 'team',
  },
];

export const invoices: Invoice[] = [
  { id: 'INV-2025-0512', date: '2025-05-11', amount: 19, currency: 'EUR', status: 'paid', plan: 'pro' },
  { id: 'INV-2025-0412', date: '2025-04-11', amount: 19, currency: 'EUR', status: 'paid', plan: 'pro' },
  { id: 'INV-2025-0312', date: '2025-03-11', amount: 19, currency: 'EUR', status: 'paid', plan: 'pro' },
  { id: 'INV-2025-0212', date: '2025-02-11', amount: 19, currency: 'EUR', status: 'paid', plan: 'pro' },
  { id: 'INV-2025-0612', date: '2025-06-11', amount: 19, currency: 'EUR', status: 'open', plan: 'pro' },
];

export const activity: ActivityEvent[] = [
  {
    id: 'a-1',
    date: '2025-06-02T09:14:00.000Z',
    label: 'Completaste la lección 24',
    detail: 'Animaciones con Reanimated 3 · Transiciones compartidas',
    kind: 'curso',
  },
  {
    id: 'a-2',
    date: '2025-06-01T18:40:00.000Z',
    label: 'Nuevo tutorial publicado',
    detail: 'Tu primer TurboModule desde cero (Kotlin + Swift)',
    kind: 'tutorial',
  },
  {
    id: 'a-3',
    date: '2025-05-30T11:02:00.000Z',
    label: 'Descarga completada',
    detail: 'Snippets de Reanimated 3 · v2.3',
    kind: 'descarga',
  },
  {
    id: 'a-4',
    date: '2025-05-28T08:20:00.000Z',
    label: 'Factura emitida',
    detail: 'INV-2025-0612 · 19,00 € · vence el 11/06',
    kind: 'factura',
  },
  {
    id: 'a-5',
    date: '2025-05-27T22:05:00.000Z',
    label: 'Sesión iniciada',
    detail: 'MacBook Pro · Valencia, ES',
    kind: 'login',
  },
];
