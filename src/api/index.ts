import { apiRequest } from './http';
import { clearToken, setToken, signToken } from './token';
import type {
  ContactPayload,
  NewsletterPayload,
  PostDetail,
  PostListItem,
  ProjectDetail,
  ProjectListItem,
  TutorialDetail,
  TutorialListItem,
} from './contracts';
import type {
  AuthSession,
  Credentials,
  DashboardData,
  Paginated,
  Plan,
  PlanId,
  Post,
  Profile,
  SignUpPayload,
  User,
} from '@/types';

export { ApiError } from './errors';
export { ApiError as ApiErrorClass } from './errors';
export { toApiError, usingMockApi } from './http';
export { getToken, clearToken, setToken } from './token';
export { decodeToken } from './token';

export interface ProjectFilters {
  q?: string;
  platform?: string;
  featured?: boolean;
  sort?: 'recent' | 'az';
  page?: number;
  pageSize?: number;
}

export interface TutorialFilters {
  q?: string;
  tag?: string;
  level?: string;
  plan?: 'todos' | 'premium' | 'gratis';
  sort?: 'recent' | 'popular' | 'az';
  page?: number;
  pageSize?: number;
}

export interface PostFilters {
  q?: string;
  tag?: string;
  sort?: 'recent' | 'popular' | 'az';
  page?: number;
  pageSize?: number;
}

export type ProjectsPage = Paginated<ProjectListItem>;
export type TutorialsPage = Paginated<TutorialListItem> & { tags: string[]; totalAll: number };
export type PostsPage = Paginated<PostListItem> & { tags: string[]; totalAll: number };
export type PostWithRelated = Post & { related: PostListItem[] };

/* ------------------------------- Perfil ------------------------------- */

export const fetchProfile = (signal?: AbortSignal) =>
  apiRequest<Profile>('/profile', { signal });

export const fetchPlans = (signal?: AbortSignal) =>
  apiRequest<Plan[]>('/plans', { signal });

/* -------------------------------- Auth -------------------------------- */

interface AuthResponse {
  user: User;
  token?: string;
}

function toSession(response: AuthResponse): AuthSession {
  const token =
    response.token ??
    signToken({
      sub: response.user.id,
      email: response.user.email,
      plan: response.user.subscription.plan,
    });
  setToken(token);
  return { token, user: response.user };
}

export async function login(credentials: Credentials): Promise<AuthSession> {
  const response = await apiRequest<AuthResponse>('/auth/login', {
    method: 'POST',
    body: credentials,
  });
  return toSession(response);
}

export async function register(payload: SignUpPayload): Promise<AuthSession> {
  const response = await apiRequest<AuthResponse>('/auth/register', {
    method: 'POST',
    body: payload,
  });
  return toSession(response);
}

export const fetchSession = (signal?: AbortSignal) =>
  apiRequest<{ user: User }>('/auth/me', { signal });

export async function logout(): Promise<void> {
  try {
    await apiRequest<{ ok: boolean }>('/auth/logout', { method: 'POST' });
  } finally {
    clearToken();
  }
}

/* ------------------------------ Proyectos ----------------------------- */

export const fetchProjects = (filters: ProjectFilters = {}, signal?: AbortSignal) =>
  apiRequest<ProjectsPage>('/projects', { query: { ...filters }, signal });

export const fetchProject = (slug: string, signal?: AbortSignal) =>
  apiRequest<ProjectDetail>(`/projects/${slug}`, { signal });

/* ------------------------------ Tutoriales ---------------------------- */

export const fetchTutorials = (filters: TutorialFilters = {}, signal?: AbortSignal) =>
  apiRequest<TutorialsPage>('/tutorials', { query: { ...filters }, signal });

export const fetchTutorial = (slug: string, signal?: AbortSignal) =>
  apiRequest<TutorialDetail>(`/tutorials/${slug}`, { signal });

/* --------------------------------- Blog ------------------------------- */

export const fetchPosts = (filters: PostFilters = {}, signal?: AbortSignal) =>
  apiRequest<PostsPage>('/posts', { query: { ...filters }, signal });

export const fetchPost = (slug: string, signal?: AbortSignal) =>
  apiRequest<PostWithRelated>(`/posts/${slug}`, { signal });

/* --------------------------- Área privada ----------------------------- */

export const fetchDashboard = (signal?: AbortSignal) =>
  apiRequest<DashboardData>('/dashboard', { signal });

export const updateCourseProgress = (courseId: string, delta: number) =>
  apiRequest<{ ok: boolean; completedLessons: number; lessons: number }>(
    `/dashboard/courses/${courseId}/progress`,
    { method: 'POST', body: { delta } },
  );

export const downloadResource = (resourceId: string) =>
  apiRequest<{ ok: boolean; downloads: number; url: string }>(
    `/dashboard/resources/${resourceId}/download`,
    { method: 'POST' },
  );

export const changePlan = (plan: PlanId) =>
  apiRequest<{ user: User }>('/dashboard/plan', { method: 'POST', body: { plan } });

/* ----------------------------- Formularios ---------------------------- */

export const sendContactMessage = (payload: ContactPayload) =>
  apiRequest<{ ok: boolean; message: string }>('/contact', { method: 'POST', body: payload });

export const subscribeNewsletter = (payload: NewsletterPayload) =>
  apiRequest<{ ok: boolean; message: string }>('/newsletter', { method: 'POST', body: payload });

/* --------------------------- Re-export tipos -------------------------- */

export type {
  ContactPayload,
  NewsletterPayload,
  PostDetail,
  PostListItem,
  ProjectDetail,
  ProjectListItem,
  TutorialDetail,
  TutorialListItem,
};
